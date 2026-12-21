import React, { useRef, useState } from 'react'
import {
  Plus, Pencil, Trash2, Eye, EyeOff, Check, X, Download, Upload, RefreshCw,
  Clock, Phone, ClipboardList, UtensilsCrossed, Settings2, Building2
} from 'lucide-react'
import { actions, cartTotals, orderTotal, useApp } from '../store'
import { statusMeta, statusOrder } from '../config'
import {
  T, money, cur, Price, TopBar, Sheet, Field, ItemThumb, StatusPill, SampleBadge, fmtTime, useAppCtx
} from '../ui'

const shadeHex = (hex, f) => {
  const n = parseInt(hex.replace('#', ''), 16)
  const r = Math.max(0, Math.min(255, Math.round(((n >> 16) & 255) * f)))
  const g = Math.max(0, Math.min(255, Math.round(((n >> 8) & 255) * f)))
  const b = Math.max(0, Math.min(255, Math.round((n & 255) * f)))
  return '#' + ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')
}

const TABS = [
  { id: 'orders', ar: 'الطلبات', en: 'Orders', Icon: ClipboardList },
  { id: 'menu', ar: 'المنيو', en: 'Menu', Icon: UtensilsCrossed },
  { id: 'branches', ar: 'الفروع', en: 'Branches', Icon: Building2 },
  { id: 'settings', ar: 'الإعدادات', en: 'Settings', Icon: Settings2 }
]

export function Admin({ go, tab }) {
  const s = useApp()
  const { config, lang } = s
  const active = TABS.some((t) => t.id === tab) ? tab : 'orders'

  return (
    <>
      <TopBar
        cfg={config}
        lang={lang}
        onLang={() => actions.setLang(lang === 'ar' ? 'en' : 'ar')}
        title={T(lang, 'لوحة التحكم', 'Admin')}
        subtitle={T(lang, 'إدارة الطلبات والمنيو', 'Orders, menu and settings')}
        right={<span className="demo-chip">{config.brand.demo ? T(lang, 'عرض تجريبي', 'Demo') : T(lang, 'مدير', 'Manager')}</span>}
      />
      <div className="screen">
        {config.brand.demo && (
          <div className="tiny" style={{ marginBottom: 10, lineHeight: 1.8 }}>
            {T(lang, 'نسخة تجريبية — الأوردرات والأسعار وهمية وبتتحفظ على جهازك بس', 'Demo — orders and prices are sample data, saved on this device only')}
          </div>
        )}
        <div className="tabs">
          {TABS.map(({ id, ar, en, Icon }) => (
            <button key={id} className={'chip' + (active === id ? ' active' : '')} onClick={() => go('/admin/' + id)}>
              <Icon size={14} /> {T(lang, ar, en)}
            </button>
          ))}
        </div>
        <div style={{ height: 14 }} />
        {active === 'orders' && <AdminOrders lang={lang} s={s} go={go} />}
        {active === 'menu' && <AdminMenu lang={lang} s={s} />}
        {active === 'branches' && <AdminBranches lang={lang} s={s} />}
        {active === 'settings' && <AdminSettings lang={lang} s={s} />}
      </div>
    </>
  )
}

/* ------------------------------------------------------------------ Orders */
function AdminOrders({ lang, s, go }) {
  const { config, orders } = s
  const [filter, setFilter] = useState('all')
  const list = [...orders].sort((a, b) => b.createdAt - a.createdAt)
  const shown = filter === 'all' ? list : list.filter((o) => o.status === filter)
  const today = list.filter((o) => new Date(o.createdAt).toDateString() === new Date().toDateString())
  const revenue = today.filter((o) => o.status !== 'canceled').reduce((t, o) => t + orderTotal(o, config).total, 0)

  const next = (o) => {
    const flow = o.mode === 'pickup' ? ['new', 'preparing', 'done'] : ['new', 'preparing', 'onway', 'done']
    const i = flow.indexOf(o.status)
    return i >= 0 && i < flow.length - 1 ? flow[i + 1] : null
  }

  return (
    <>
      <div className="stat-grid">
        <div className="stat">
          <span>{T(lang, 'طلبات النهاردة', "Today's orders")}</span>
          <b>{today.length}</b>
        </div>
        <div className="stat">
          <span>{T(lang, 'إيراد النهاردة', "Today's revenue")}</span>
          <b>{money(revenue)} <span style={{ fontSize: 11 }}>{cur(config, lang)}</span></b>
        </div>
      </div>

      <div className="chips" style={{ marginTop: 12, gap: 8 }}>
        <button className={'chip' + (filter === 'all' ? ' active' : '')} onClick={() => setFilter('all')}>
          {T(lang, 'الكل', 'All')} · {list.length}
        </button>
        {statusOrder.map((st) => (
          <button key={st} className={'chip' + (filter === st ? ' active' : '')} onClick={() => setFilter(st)}>
            {T(lang, statusMeta[st].ar, statusMeta[st].en)} · {list.filter((o) => o.status === st).length}
          </button>
        ))}
        <button className={'chip' + (filter === 'canceled' ? ' active' : '')} onClick={() => setFilter('canceled')}>
          {T(lang, 'ملغي', 'Canceled')} · {list.filter((o) => o.status === 'canceled').length}
        </button>
      </div>

      <div className="stack" style={{ marginTop: 12 }}>
        {shown.length === 0 && (
          <div className="empty" style={{ padding: '30px 18px' }}>
            <ClipboardList size={22} style={{ marginBottom: 10 }} />
            <div style={{ fontWeight: 700, color: 'var(--text)', marginBottom: 6 }}>
              {list.length === 0 ? T(lang, 'مفيش طلبات لسه', 'No orders yet') : T(lang, 'مفيش طلبات في الحالة دي', 'No orders in this state')}
            </div>
            <div style={{ lineHeight: 1.9 }}>
              {list.length === 0
                ? T(lang, 'اعمل أوردر من شاشة العميل وهتلاقيه هنا فوراً', 'Place an order from the customer side and it shows up here')
                : T(lang, 'جرّب فلتر تاني', 'Try another filter')}
            </div>
            {list.length === 0 && (
              <button className="btn sm ghost" style={{ marginTop: 14, marginInline: 'auto' }} onClick={() => go('/home')}>
                {T(lang, 'اطلب كعميل', 'Order as a customer')}
              </button>
            )}
          </div>
        )}
        {shown.map((o) => {
          const branch = config.branches.find((b) => b.id === o.branchId)
          const t = orderTotal(o, config)
          const nx = next(o)
          return (
            <div key={o.id} className="card">
              <div className="row between">
                <div className="row" style={{ gap: 8 }}>
                  <span className="h3">#{o.number}</span>
                  <StatusPill lang={lang} status={o.status} meta={statusMeta} />
                </div>
                <span className="tiny">{fmtTime(o.createdAt, lang)}</span>
              </div>
              <div className="tiny" style={{ marginTop: 6 }}>
                {T(lang, branch?.nameAr, branch?.nameEn)} · {o.customer.name} · <span className="ltr">{o.customer.phone}</span>
              </div>
              <div className="tiny" style={{ marginTop: 4 }}>
                {o.mode === 'delivery' ? T(lang, 'توصيل', 'Delivery') : T(lang, 'استلام', 'Pickup')}
                {o.address && (o.address.street || o.address.area) ? ` · ${[o.address.area, o.address.street, o.address.house].filter(Boolean).join('، ')}` : ''}
              </div>
              <div className="divider" style={{ margin: '10px 0' }} />
              <div className="tiny" style={{ lineHeight: 1.9 }}>
                {o.lines.map((l) => `${l.qty}× ${T(lang, l.ar, l.en)}`).join(' · ')}
              </div>
              <div className="row between" style={{ marginTop: 10 }}>
                <Price cfg={config} lang={lang} value={t.total} />
                <div className="row" style={{ gap: 6 }}>
                  {nx && (
                    <button className="btn tiny primary" onClick={() => actions.setOrderStatus(o.id, nx)}>
                      <Check size={12} /> {T(lang, statusMeta[nx].ar, statusMeta[nx].en)}
                    </button>
                  )}
                  {o.status !== 'canceled' && o.status !== 'done' && (
                    <button className="btn tiny danger" onClick={() => actions.setOrderStatus(o.id, 'canceled')}>
                      <X size={12} /> {T(lang, 'إلغاء', 'Cancel')}
                    </button>
                  )}
                  <button className="btn tiny ghost" onClick={() => go('/orders/' + o.id)}>
                    {T(lang, 'تفاصيل', 'Details')}
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </>
  )
}

/* ------------------------------------------------------------------ Menu */
function AdminMenu({ lang, s }) {
  const { config } = s
  const ctx = useAppCtx()
  const [editing, setEditing] = useState(null)
  const [q, setQ] = useState('')
  const items = config.items.filter((i) => (i.ar + ' ' + i.en).toLowerCase().includes(q.trim().toLowerCase()))

  const blank = {
    id: 'it-' + Math.random().toString(36).slice(2, 7),
    cat: config.categories[0].id,
    ar: '',
    en: '',
    dar: '',
    den: '',
    price: 0,
    tag: '',
    hidden: false
  }

  return (
    <>
      <div className="row between">
        <div className="h2">{T(lang, 'أصناف المنيو', 'Menu items')}</div>
        <button className="btn sm primary" onClick={() => setEditing(blank)}>
          <Plus size={15} /> {T(lang, 'إضافة صنف', 'Add item')}
        </button>
      </div>
      <div style={{ position: 'relative', marginTop: 12 }}>
        <input className="input" placeholder={T(lang, 'دوّر على صنف…', 'Search items…')} value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      <div className="tiny" style={{ marginTop: 8 }}>
        {T(lang, `${config.items.filter((i) => !i.hidden).length} ظاهر · ${config.items.filter((i) => i.hidden).length} مخفي`, `${config.items.filter((i) => !i.hidden).length} visible · ${config.items.filter((i) => i.hidden).length} hidden`)}
      </div>
      <div className="stack" style={{ marginTop: 10 }}>
        {items.map((it) => {
          const cat = config.categories.find((c) => c.id === it.cat)
          return (
            <div key={it.id} className={'item-row' + (it.hidden ? ' hidden-item' : '')}>
              <ItemThumb item={it} catIcon={cat?.icon} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="item-title">{T(lang, it.ar, it.en)}</div>
                <div className="tiny" style={{ marginTop: 3 }}>
                  {T(lang, cat?.nameAr, cat?.nameEn)} · {money(it.price)} {cur(config, lang)}
                </div>
              </div>
              <div className="row" style={{ gap: 4 }}>
                <button className="iconbtn" style={{ width: 32, height: 32 }} onClick={() => actions.toggleItem(it.id)} title="hide">
                  {it.hidden ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
                <button className="iconbtn" style={{ width: 32, height: 32 }} onClick={() => setEditing(it)} title="edit">
                  <Pencil size={14} />
                </button>
                <button
                  className="iconbtn"
                  style={{ width: 32, height: 32 }}
                  onClick={() => {
                    if (confirm(T(lang, 'تحذف الصنف نهائي؟', 'Delete this item?'))) actions.deleteItem(it.id)
                  }}
                  title="delete"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {editing && (
        <Sheet onClose={() => setEditing(null)}>
          <ItemForm
            lang={lang}
            config={config}
            value={editing}
            onCancel={() => setEditing(null)}
            onSave={(v) => {
              actions.saveItem(v)
              setEditing(null)
              ctx.toast(T(lang, 'اتحفظ', 'Saved'))
            }}
          />
        </Sheet>
      )}
    </>
  )
}

function ItemForm({ lang, config, value, onSave, onCancel }) {
  const [v, setV] = useState(value)
  const set = (k, val) => setV((x) => ({ ...x, [k]: val }))
  return (
    <>
      <div className="h2" style={{ marginBottom: 14 }}>
        {value.ar ? T(lang, 'تعديل صنف', 'Edit item') : T(lang, 'صنف جديد', 'New item')}
      </div>
      <div className="stack">
        <div className="grid2">
          <Field label={T(lang, 'الاسم بالعربي', 'Name (AR)')}>
            <input className="input" value={v.ar} onChange={(e) => set('ar', e.target.value)} />
          </Field>
          <Field label={T(lang, 'الاسم بالإنجليزي', 'Name (EN)')}>
            <input className="input" value={v.en} onChange={(e) => set('en', e.target.value)} />
          </Field>
        </div>
        <Field label={T(lang, 'الوصف بالعربي', 'Description (AR)')}>
          <textarea className="input" style={{ minHeight: 60 }} value={v.dar} onChange={(e) => set('dar', e.target.value)} />
        </Field>
        <Field label={T(lang, 'الوصف بالإنجليزي', 'Description (EN)')}>
          <textarea className="input" style={{ minHeight: 60 }} value={v.den} onChange={(e) => set('den', e.target.value)} />
        </Field>
        <div className="grid3">
          <Field label={T(lang, 'السعر', 'Price')}>
            <input className="input" inputMode="numeric" value={v.price} onChange={(e) => set('price', Number(e.target.value.replace(/\D/g, '')) || 0)} />
          </Field>
          <Field label={T(lang, 'الوزن', 'Weight')}>
            <input className="input" value={v.weight || ''} onChange={(e) => set('weight', e.target.value)} placeholder="250 جم" />
          </Field>
          <Field label={T(lang, 'القسم', 'Category')}>
            <select className="input" value={v.cat} onChange={(e) => set('cat', e.target.value)}>
              {config.categories.map((c) => (
                <option key={c.id} value={c.id}>{T(lang, c.nameAr, c.nameEn)}</option>
              ))}
            </select>
          </Field>
        </div>
        <Field label={T(lang, 'تمييز', 'Tag')}>
          <select className="input" value={v.tag || ''} onChange={(e) => set('tag', e.target.value)}>
            <option value="">{T(lang, 'بدون', 'None')}</option>
            <option value="popular">{T(lang, 'الأكثر طلباً', 'Popular')}</option>
            <option value="new">{T(lang, 'جديد', 'New')}</option>
            <option value="spicy">{T(lang, 'حار', 'Spicy')}</option>
            <option value="light">{T(lang, 'خفيف', 'Light')}</option>
          </select>
        </Field>
        <div className="row between card flat" style={{ padding: 12 }} onClick={() => set('hidden', !v.hidden)}>
          <span className="small">{T(lang, 'مخفي من المنيو', 'Hidden from menu')}</span>
          <span className="badge off">{v.hidden ? T(lang, 'مخفي', 'Hidden') : T(lang, 'ظاهر', 'Visible')}</span>
        </div>
      </div>
      <div className="row" style={{ gap: 10, marginTop: 16 }}>
        <button className="btn ghost" onClick={onCancel}>{T(lang, 'إلغاء', 'Cancel')}</button>
        <button className="btn primary" onClick={() => onSave(v)} disabled={!v.ar || !v.price}>{T(lang, 'حفظ', 'Save')}</button>
      </div>
    </>
  )
}

/* ------------------------------------------------------------------ Branches */
function AdminBranches({ lang, s }) {
  const { config } = s
  const ctx = useAppCtx()
  const [editing, setEditing] = useState(null)

  const blank = {
    id: 'br-' + Math.random().toString(36).slice(2, 7),
    nameAr: '',
    nameEn: '',
    areaAr: '',
    areaEn: '',
    addressAr: '',
    addressEn: '',
    phone: '',
    eta: 35,
    open: true
  }

  return (
    <>
      <div className="row between">
        <div className="h2">{T(lang, 'الفروع', 'Branches')}</div>
        <button className="btn sm primary" onClick={() => setEditing(blank)}>
          <Plus size={15} /> {T(lang, 'إضافة فرع', 'Add branch')}
        </button>
      </div>
      <div className="stack" style={{ marginTop: 12 }}>
        {config.branches.map((b) => (
          <div key={b.id} className="card">
            <div className="row between">
              <div>
                <div className="h3">{T(lang, b.nameAr, b.nameEn)}</div>
                <div className="tiny" style={{ marginTop: 4 }}>{T(lang, b.areaAr, b.areaEn)}</div>
              </div>
              <span className={'badge ' + (b.open ? 'new' : 'off')}>{b.open ? T(lang, 'مفتوح', 'Open') : T(lang, 'مقفول', 'Closed')}</span>
            </div>
            <div className="tiny row" style={{ gap: 10, marginTop: 10 }}>
              <span className="row" style={{ gap: 4 }}><Clock size={12} /> {b.eta} {T(lang, 'دقيقة', 'min')}</span>
              <span className="row" style={{ gap: 4 }}><Phone size={12} /> <span className="ltr">{b.phone}</span></span>
            </div>
            <div className="row" style={{ gap: 8, marginTop: 12 }}>
              <button className="btn tiny ghost" onClick={() => actions.toggleBranch(b.id)}>
                {b.open ? T(lang, 'اقفله', 'Close') : T(lang, 'افتحه', 'Open')}
              </button>
              <button className="btn tiny ghost" onClick={() => setEditing(b)}>
                <Pencil size={12} /> {T(lang, 'تعديل', 'Edit')}
              </button>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <Sheet onClose={() => setEditing(null)}>
          <BranchForm
            lang={lang}
            value={editing}
            onCancel={() => setEditing(null)}
            onSave={(v) => {
              actions.saveBranch(v)
              setEditing(null)
              ctx.toast(T(lang, 'اتحفظ', 'Saved'))
            }}
          />
        </Sheet>
      )}
    </>
  )
}

function BranchForm({ lang, value, onSave, onCancel }) {
  const [v, setV] = useState(value)
  const set = (k, val) => setV((x) => ({ ...x, [k]: val }))
  return (
    <>
      <div className="h2" style={{ marginBottom: 14 }}>{T(lang, 'بيانات الفرع', 'Branch details')}</div>
      <div className="stack">
        <div className="grid2">
          <Field label={T(lang, 'الاسم بالعربي', 'Name (AR)')}>
            <input className="input" value={v.nameAr} onChange={(e) => set('nameAr', e.target.value)} />
          </Field>
          <Field label={T(lang, 'الاسم بالإنجليزي', 'Name (EN)')}>
            <input className="input" value={v.nameEn} onChange={(e) => set('nameEn', e.target.value)} />
          </Field>
        </div>
        <div className="grid2">
          <Field label={T(lang, 'المنطقة بالعربي', 'Area (AR)')}>
            <input className="input" value={v.areaAr} onChange={(e) => set('areaAr', e.target.value)} />
          </Field>
          <Field label={T(lang, 'المنطقة بالإنجليزي', 'Area (EN)')}>
            <input className="input" value={v.areaEn} onChange={(e) => set('areaEn', e.target.value)} />
          </Field>
        </div>
        <Field label={T(lang, 'العنوان بالعربي', 'Address (AR)')}>
          <input className="input" value={v.addressAr} onChange={(e) => set('addressAr', e.target.value)} />
        </Field>
        <Field label={T(lang, 'العنوان بالإنجليزي', 'Address (EN)')}>
          <input className="input" value={v.addressEn} onChange={(e) => set('addressEn', e.target.value)} />
        </Field>
        <div className="grid2">
          <Field label={T(lang, 'الموبايل', 'Phone')}>
            <input className="input ltr" value={v.phone} onChange={(e) => set('phone', e.target.value)} />
          </Field>
          <Field label={T(lang, 'وقت التوصيل (دقيقة)', 'ETA (min)')}>
            <input className="input" inputMode="numeric" value={v.eta} onChange={(e) => set('eta', Number(e.target.value.replace(/\D/g, '')) || 0)} />
          </Field>
        </div>
        <div className="row between card flat" style={{ padding: 12 }} onClick={() => set('open', !v.open)}>
          <span className="small">{T(lang, 'الفرع مفتوح', 'Branch open')}</span>
          <span className="badge accent">{v.open ? T(lang, 'مفتوح', 'Open') : T(lang, 'مقفول', 'Closed')}</span>
        </div>
      </div>
      <div className="row" style={{ gap: 10, marginTop: 16 }}>
        <button className="btn ghost" onClick={onCancel}>{T(lang, 'إلغاء', 'Cancel')}</button>
        <button className="btn primary" onClick={() => onSave(v)} disabled={!v.nameAr}>{T(lang, 'حفظ', 'Save')}</button>
      </div>
    </>
  )
}

/* ------------------------------------------------------------------ Settings */
function AdminSettings({ lang, s }) {
  const { config } = s
  const ctx = useAppCtx()
  const fileRef = useRef(null)
  const [brand, setBrand] = useState(config.brand)
  const [set, setSet] = useState(config.settings)

  const primaries = ['#7d1410', '#12352a', '#1b2437', '#3a2418', '#5b1a2b', '#20303a']
  const golds = ['#f6bd4b', '#e0a85b', '#d9b382', '#cbb994', '#e8dcc0', '#a8c6aa']

  const save = () => {
    actions.saveBrand(brand)
    actions.saveSettings({ ...set, deliveryFee: Number(set.deliveryFee) || 0, minOrder: Number(set.minOrder) || 0, prepMinutes: Number(set.prepMinutes) || 0 })
    ctx.toast(T(lang, 'اتحفظت الإعدادات', 'Settings saved'))
  }

  const exportCfg = () => {
    const { brand: b, settings: st, branches, categories, items } = config
    const blob = new Blob([JSON.stringify({ brand: b, settings: st, branches, categories, items }, null, 2)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'config.json'
    a.click()
  }

  const importCfg = (file) => {
    const r = new FileReader()
    r.onload = () => {
      try {
        const parsed = JSON.parse(String(r.result))
        actions.importConfig(parsed)
        ctx.toast(T(lang, 'اتحمّل ملف الإعدادات', 'Config imported'))
      } catch (e) {
        ctx.toast(T(lang, 'الملف مش صالح', 'Invalid file'))
      }
    }
    r.readAsText(file)
  }

  return (
    <>
      <div className="card">
        <div className="h3" style={{ marginBottom: 12 }}>{T(lang, 'هوية البراند', 'Brand')}</div>
        <div className="stack">
          <div className="grid2">
            <Field label={T(lang, 'الاسم بالعربي', 'Name (AR)')}>
              <input className="input" value={brand.nameAr} onChange={(e) => setBrand({ ...brand, nameAr: e.target.value, monogram: e.target.value.slice(0, 1) })} />
            </Field>
            <Field label={T(lang, 'الاسم بالإنجليزي', 'Name (EN)')}>
              <input className="input" value={brand.nameEn} onChange={(e) => setBrand({ ...brand, nameEn: e.target.value })} />
            </Field>
          </div>
          <Field label={T(lang, 'الوصف المختصر', 'Tagline')}>
            <input className="input" value={brand.taglineAr} onChange={(e) => setBrand({ ...brand, taglineAr: e.target.value })} />
          </Field>
          <Field label={T(lang, 'رقم المطعم', 'Restaurant phone')}>
            <input className="input ltr" value={brand.phone} onChange={(e) => setBrand({ ...brand, phone: e.target.value })} />
          </Field>
          <div>
            <div className="label" style={{ marginBottom: 8 }}>{T(lang, 'لون البراند', 'Brand colour')}</div>
            <div className="swatches">
              {primaries.map((c) => (
                <button key={c} className={'swatch' + ((brand.primary || '').toLowerCase() === c ? ' on' : '')} style={{ background: c }} onClick={() => setBrand({ ...brand, primary: c, primaryLight: shadeHex(c, 1.1), primaryDark: shadeHex(c, 0.58) })} />
              ))}
              <input type="color" value={brand.primary} onChange={(e) => setBrand({ ...brand, primary: e.target.value, primaryLight: shadeHex(e.target.value, 1.1), primaryDark: shadeHex(e.target.value, 0.58) })} style={{ width: 42, height: 36, background: 'none', border: '1px solid var(--line)', borderRadius: 12, padding: 2 }} />
            </div>
            <div className="label" style={{ margin: '10px 0 8px' }}>{T(lang, 'لون التمييز', 'Accent colour')}</div>
            <div className="swatches">
              {golds.map((c) => (
                <button key={c} className={'swatch' + ((brand.gold || '').toLowerCase() === c ? ' on' : '')} style={{ background: c }} onClick={() => setBrand({ ...brand, gold: c, accent: c })} />
              ))}
              <input type="color" value={brand.gold} onChange={(e) => setBrand({ ...brand, gold: e.target.value, accent: e.target.value })} style={{ width: 42, height: 36, background: 'none', border: '1px solid var(--line)', borderRadius: 12, padding: 2 }} />
            </div>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginTop: 12 }}>
        <div className="h3" style={{ marginBottom: 12 }}>{T(lang, 'إعدادات الطلب', 'Order settings')}</div>
        <div className="grid3">
          <Field label={T(lang, 'التوصيل', 'Delivery')}>
            <input className="input" inputMode="numeric" value={set.deliveryFee} onChange={(e) => setSet({ ...set, deliveryFee: e.target.value })} />
          </Field>
          <Field label={T(lang, 'أقل أوردر', 'Min order')}>
            <input className="input" inputMode="numeric" value={set.minOrder} onChange={(e) => setSet({ ...set, minOrder: e.target.value })} />
          </Field>
          <Field label={T(lang, 'وقت التحضير', 'Prep min')}>
            <input className="input" inputMode="numeric" value={set.prepMinutes} onChange={(e) => setSet({ ...set, prepMinutes: e.target.value })} />
          </Field>
        </div>
      </div>

      <button className="btn primary" style={{ marginTop: 12 }} onClick={save}>
        <Check size={16} /> {T(lang, 'حفظ الإعدادات', 'Save settings')}
      </button>

      <div className="card" style={{ marginTop: 12 }}>
        <div className="h3">{T(lang, 'نسخة جديدة لعميل', 'New client copy')}</div>
        <div className="tiny" style={{ marginTop: 6, lineHeight: 1.9 }}>
          {T(lang, 'نزّل ملف الإعدادات وحطه مكان src/config.js في نسخة العميل — نفس الكود بيشتغل بأي براند.', 'Download the config and drop it in as src/config.js in the client copy — same code, any brand.')}
        </div>
        <div className="row" style={{ gap: 8, marginTop: 12 }}>
          <button className="btn sm ghost" onClick={exportCfg}>
            <Download size={14} /> {T(lang, 'تنزيل الإعدادات', 'Download config')}
          </button>
          <button className="btn sm ghost" onClick={() => fileRef.current?.click()}>
            <Upload size={14} /> {T(lang, 'استيراد', 'Import')}
          </button>
          <input ref={fileRef} type="file" accept="application/json" style={{ display: 'none' }} onChange={(e) => e.target.files?.[0] && importCfg(e.target.files[0])} />
        </div>
        <div className="divider" />
        <button
          className="btn sm danger"
          onClick={() => {
            if (confirm(T(lang, 'هيرجع كل حاجة زي الأول. متأكد؟', 'This resets everything. Sure?'))) actions.resetDemo()
          }}
        >
          <RefreshCw size={14} /> {T(lang, 'إعادة ضبط البيانات التجريبية', 'Reset demo data')}
        </button>
      </div>

      <div className="tiny" style={{ textAlign: 'center', marginTop: 14, lineHeight: 1.9 }}>
        {T(lang, 'البيانات بتتحفظ على الجهاز ده بس (localStorage) — مفيش سيرفر', 'Data is stored on this device only (localStorage) — no server')}
      </div>
    </>
  )
}
