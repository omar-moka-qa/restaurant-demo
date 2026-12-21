import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
  Volume2, VolumeX, Bike, Store, Armchair, MapPin, Navigation, Clock, Check, Plus, Minus,
  ShoppingBag, Search, ChevronLeft, Phone, ReceiptText, UserRound, LogOut, Info, Utensils
} from 'lucide-react'
import { actions, cartTotals, orderTotal, useApp } from '../store'
import { statusMeta, extraOptions } from '../config'
import {
  T, money, cur, wt, Price, Brand, BrandBlock, TopBar, BottomNav, CartBar, Sheet, Field, Stepper,
  ItemThumb, StatusPill, TagBadge, SampleBadge, fmtTime, fmtDay, modeLabel, useAppCtx, CatIcon
} from '../ui'

const dist = (a, b, c, d) => {
  const R = 6371
  const dLat = ((c - a) * Math.PI) / 180
  const dLng = ((d - b) * Math.PI) / 180
  const x = Math.sin(dLat / 2) ** 2 + Math.cos((a * Math.PI) / 180) * Math.cos((c * Math.PI) / 180) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(x))
}

/* ------------------------------------------------------------- splash */
export function Splash({ go }) {
  const s = useApp()
  const { config, lang, session } = s
  const video = useRef(null)
  const [muted, setMuted] = useState(true)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => go(session ? '/menu' : '/login'), 7000)
    return () => clearTimeout(t)
  }, [])

  const toggleSound = () => {
    const v = video.current
    if (!v) return
    v.muted = !muted
    setMuted(!muted)
    if (!v.muted) v.play().catch(() => {})
  }

  return (
    <div className="splash">
      <img className="poster" src="./splash.jpg" alt="" />
      <video
        ref={video}
        className={ready ? 'ready' : ''}
        poster="./splash.jpg"
        autoPlay
        muted
        playsInline
        loop
        preload="auto"
        onCanPlay={() => setReady(true)}
        onPlaying={() => setReady(true)}
        onError={() => { setFailed(true); setReady(false) }}
        style={failed ? { opacity: 0 } : undefined}
      >
        <source src="./splash.webm" type="video/webm" />
        <source src="./splash.mp4" type="video/mp4" />
      </video>
      <div className="splash-shade" />
      <div className="splash-content">
        <div className="splash-mark">{T(lang, config.brand.nameAr, config.brand.nameEn).trim().charAt(0)}</div>
        <div className="splash-title">{T(lang, config.brand.nameAr, config.brand.nameEn)}</div>
        <div className="splash-tag">{T(lang, config.brand.taglineAr, config.brand.taglineEn)}</div>
        <div className="splash-actions">
          <button className="pill" onClick={toggleSound}>
            {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
            {muted ? T(lang, 'تشغيل الصوت', 'Sound on') : T(lang, 'كتم الصوت', 'Mute')}
          </button>
          <button className="pill solid" onClick={() => go(session ? '/menu' : '/login')}>
            {T(lang, 'تخطي', 'Skip')}
          </button>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------- login */
export function Login({ go }) {
  const s = useApp()
  const { config, lang } = s
  const [mode, setMode] = useState('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [pass, setPass] = useState('')
  const [err, setErr] = useState('')

  const enter = (role, who) => {
    actions.login(role, who)
    go(role === 'admin' ? '/admin' : '/method')
  }

  const submit = () => {
    if (mode === 'signup' && !name.trim()) return setErr(T(lang, 'اكتب اسمك', 'Enter your name'))
    if (!email.includes('@')) return setErr(T(lang, 'اكتب إيميل صحيح', 'Enter a valid email'))
    if (pass.length < 4) return setErr(T(lang, 'كلمة المرور قصيرة', 'Password is too short'))
    enter('customer', name.trim() || T(lang, 'عميل تجريبي', 'Demo guest'))
  }

  return (
    <div className="screen" style={{ paddingTop: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <div className="langpill">
          <button className={lang === 'ar' ? 'on' : ''} onClick={() => actions.setLang('ar')}>عربي</button>
          <button className={lang === 'en' ? 'on' : ''} onClick={() => actions.setLang('en')}>EN</button>
        </div>
      </div>

      <div style={{ marginTop: 10 }}>
        <BrandBlock cfg={config} lang={lang} large />
      </div>

      <div className="card" style={{ marginTop: 22, padding: 14 }}>
        <button className="googlebtn" onClick={() => enter('customer', T(lang, 'عميل تجريبي', 'Demo guest'))}>
          <span className="gmark">G</span> {T(lang, 'تسجيل الدخول بـ Google', 'Continue with Google')}
        </button>
        <div className="stack" style={{ marginTop: 12 }}>
          {mode === 'signup' && (
            <input className="input" placeholder={T(lang, 'الاسم', 'Name')} value={name} onChange={(e) => setName(e.target.value)} />
          )}
          <input className="input" placeholder={T(lang, 'الإيميل', 'Email')} value={email} onChange={(e) => setEmail(e.target.value)} inputMode="email" />
          <input className="input" type="password" placeholder={T(lang, 'كلمة المرور', 'Password')} value={pass} onChange={(e) => setPass(e.target.value)} />
          {err && <div className="tiny" style={{ color: '#ffb3a8' }}>{err}</div>}
          <button className="btn primary" onClick={submit}>
            {mode === 'login' ? T(lang, 'تسجيل الدخول', 'Sign in') : T(lang, 'إنشاء حساب', 'Create account')}
          </button>
        </div>
        <div className="divider" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, textAlign: 'center' }}>
          <button className="small" style={{ color: 'var(--cream)', textDecoration: 'underline' }} onClick={() => setErr(T(lang, 'الاسترجاع مش مفعّل في النسخة التجريبية', 'Password reset is off in the demo'))}>
            {T(lang, 'نسيت كلمة المرور؟', 'Forgot password?')}
          </button>
          <button className="small" style={{ color: 'var(--cream)', textDecoration: 'underline' }} onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setErr('') }}>
            {mode === 'login' ? T(lang, 'معندكش حساب؟ اعمل حساب جديد', 'No account? Create one') : T(lang, 'عندك حساب؟ سجّل الدخول', 'Have an account? Sign in')}
          </button>
          <button className="small" style={{ color: 'var(--gold)', fontWeight: 800 }} onClick={() => enter('admin', T(lang, 'مدير المطعم', 'Restaurant manager'))}>
            {T(lang, 'دخول كمدير المطعم (عرض)', 'Enter as manager (demo)')}
          </button>
        </div>
      </div>
      <p className="tiny" style={{ textAlign: 'center', marginTop: 14 }}>
        {T(lang, 'نسخة تجريبية — الدخول بأي إيميل وباسورد، مفيش حسابات حقيقية', 'Demo — any email and password work, no real accounts')}
      </p>
    </div>
  )
}

/* ------------------------------------------------------------- method */
export function Method({ go }) {
  const s = useApp()
  const { config, lang, session, fulfilment } = s
  const [table, setTable] = useState(fulfilment.table || '')
  const [tableErr, setTableErr] = useState('')

  const choose = (mode) => {
    actions.setMode(mode)
    if (mode === 'dinein') return
    go('/setup')
  }

  const startDineIn = () => {
    if (!table.trim()) return setTableErr(T(lang, 'اكتب رقم الترابيزة الصحيح', 'Enter a valid table number'))
    actions.setTable(table.trim())
    actions.setBranch(config.branches[0].id)
    go('/menu')
  }

  return (
    <>
      <TopBar cfg={config} lang={lang} onLang={() => actions.setLang(lang === 'ar' ? 'en' : 'ar')} />
      <div className="screen">
        <div style={{ textAlign: 'center', marginTop: 6 }}>
          <div className="h1">{T(lang, 'أهلاً ' + (session?.name || ''), 'Hi ' + (session?.name || ''))}</div>
          <div className="small muted" style={{ marginTop: 6 }}>{T(lang, 'تحب تستلم طلبك إزاي؟', 'How would you like your order?')}</div>
        </div>

        <div className="stack" style={{ marginTop: 18 }}>
          <button className={'choice' + (fulfilment.mode === 'pickup' ? ' on' : '')} onClick={() => choose('pickup')}>
            <span className="ic"><Store size={22} /></span>
            <span style={{ flex: 1 }}>
              <span className="h3" style={{ display: 'block' }}>{T(lang, 'استلام من الفرع', 'Pickup')}</span>
              <span className="tiny">{T(lang, 'اطلب واستلم بنفسك من الفرع', 'Order and collect it yourself')}</span>
            </span>
            <ChevronLeft size={18} style={{ color: 'var(--muted-2)' }} />
          </button>

          <button className={'choice' + (fulfilment.mode === 'delivery' ? ' on' : '')} onClick={() => choose('delivery')}>
            <span className="ic"><Bike size={22} /></span>
            <span style={{ flex: 1 }}>
              <span className="h3" style={{ display: 'block' }}>{T(lang, 'دليفري', 'Delivery')}</span>
              <span className="tiny">{T(lang, 'نوصّل طلبك لحد باب البيت', 'We deliver to your door')}</span>
            </span>
            <ChevronLeft size={18} style={{ color: 'var(--muted-2)' }} />
          </button>

          <div className={'choice' + (fulfilment.mode === 'dinein' ? ' on' : '')} onClick={() => actions.setMode('dinein')}>
            <span className="ic"><Armchair size={22} /></span>
            <span style={{ flex: 1 }}>
              <span className="h3" style={{ display: 'block' }}>{T(lang, 'طلب من الصالة', 'Dine-in')}</span>
              <span className="tiny">{T(lang, 'اطلب وانت قاعد على الترابيزة', 'Order from your table')}</span>
            </span>
          </div>

          {fulfilment.mode === 'dinein' && (
            <div className="card">
              <Field label={T(lang, 'رقم الترابيزة', 'Table number')}>
                <input className="input" value={table} onChange={(e) => { setTable(e.target.value); setTableErr('') }} inputMode="numeric" placeholder="12" />
              </Field>
              {tableErr && <div className="tiny" style={{ color: '#ffb3a8', marginTop: 8 }}>{tableErr}</div>}
              <button className="btn primary" style={{ marginTop: 12 }} onClick={startDineIn}>
                {T(lang, 'ابدأ الطلب', 'Start ordering')}
              </button>
            </div>
          )}
        </div>

        <p className="tiny" style={{ textAlign: 'center', marginTop: 18 }}>
          {T(lang, 'عرض تجريبي — البيانات كلها عينة', 'Demo build — all data is sample data')}
        </p>
      </div>
    </>
  )
}

/* ------------------------------------------------------------- setup (delivery / pickup) */
export function Setup({ go }) {
  const s = useApp()
  const { config, lang, fulfilment } = s
  const [addr, setAddr] = useState(fulfilment.address)
  const [locating, setLocating] = useState(false)
  const [locMsg, setLocMsg] = useState('')
  const [err, setErr] = useState('')

  const set = (k, v) => setAddr((a) => ({ ...a, [k]: v }))

  const matched = useMemo(() => {
    const area = (addr.area || '').trim()
    if (!area) return null
    const byArea = config.branches.find((b) => (b.areas || []).some((x) => area.includes(x) || x.includes(area)))
    return byArea || null
  }, [addr.area, config.branches])

  useEffect(() => {
    if (fulfilment.mode === 'delivery' && matched && matched.id !== fulfilment.branchId) actions.setBranch(matched.id)
  }, [matched])

  const locate = () => {
    if (!navigator.geolocation) {
      setLocMsg(T(lang, 'المتصفح لا يدعم تحديد الموقع، اختار الفرع يدوياً.', 'Location is not supported here, pick a branch manually.'))
      return
    }
    setLocating(true)
    setLocMsg('')
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords
        let best = config.branches[0]
        let bestD = Infinity
        config.branches.forEach((b) => {
          const d = dist(latitude, longitude, b.lat, b.lng)
          if (d < bestD) { bestD = d; best = b }
        })
        actions.setBranch(best.id)
        actions.setLocated(true)
        setLocating(false)
        setLocMsg(T(lang, `تم تحديد موقعك — أقرب فرع: ${best.nameAr} (حوالي ${bestD.toFixed(1)} كم)`, `Located — nearest branch: ${best.nameEn} (~${bestD.toFixed(1)} km)`))
      },
      () => {
        setLocating(false)
        setLocMsg(T(lang, 'لم نتمكن من الوصول لموقعك. فعّل إذن الموقع من المتصفح، أو اكتب عنوانك.', 'Could not read your location. Allow location access, or type your address.'))
      },
      { timeout: 8000 }
    )
  }

  const continueToMenu = () => {
    if (fulfilment.mode === 'delivery') {
      if (!addr.house.trim() || !addr.street.trim() || !addr.area.trim()) {
        setErr(T(lang, 'اكتب رقم المنزل واسم الشارع والمنطقة', 'Enter house number, street and area'))
        return
      }
      actions.setAddress(addr)
      if (matched) actions.setBranch(matched.id)
    } else if (!fulfilment.branchId) {
      setErr(T(lang, 'اختر الفرع', 'Choose a branch'))
      return
    }
    go('/menu')
  }

  if (!fulfilment.mode) {
    return (
      <div className="screen" style={{ paddingTop: 30 }}>
        <div className="empty">{T(lang, 'اختار طريقة الاستلام الأول', 'Choose how you want your order first')}</div>
        <button className="btn ghost" style={{ marginTop: 14 }} onClick={() => go('/method')}>{T(lang, 'رجوع', 'Back')}</button>
      </div>
    )
  }

  const branch = config.branches.find((b) => b.id === fulfilment.branchId) || config.branches[0]

  return (
    <>
      <TopBar cfg={config} lang={lang} onBack={() => go('/method')} onLang={() => actions.setLang(lang === 'ar' ? 'en' : 'ar')} title={modeLabel(lang, fulfilment.mode)} />
      <div className="screen">
        {fulfilment.mode === 'delivery' ? (
          <>
            <div className="card">
              <div className="row between">
                <div>
                  <div className="h3">{T(lang, 'موقعك المباشر', 'Your location')}</div>
                  <div className="tiny" style={{ marginTop: 4 }}>{T(lang, 'حدد موقعك علشان نوصلك من أقرب فرع', 'Use your location to pick the nearest branch')}</div>
                </div>
                <Navigation size={20} color="var(--gold)" />
              </div>
              <button className="btn ghost" style={{ marginTop: 12 }} onClick={locate} disabled={locating}>
                <MapPin size={16} /> {locating ? T(lang, 'جارٍ تحديد موقعك…', 'Locating…') : T(lang, 'تحديد موقعي الآن', 'Locate me')}
              </button>
              {locMsg && <div className="tiny" style={{ marginTop: 10 }}>{locMsg}</div>}
            </div>

            <div className="card" style={{ marginTop: 12 }}>
              <div className="h3" style={{ marginBottom: 12 }}>{T(lang, 'العنوان بالتفصيل', 'Delivery address')}</div>
              <div className="stack">
                <div className="grid2">
                  <Field label={T(lang, 'رقم المنزل', 'House no.')}>
                    <input className="input" value={addr.house} onChange={(e) => set('house', e.target.value)} placeholder={T(lang, 'مثلاً 12', 'e.g. 12')} />
                  </Field>
                  <Field label={T(lang, 'المنطقة', 'Area')}>
                    <input className="input" value={addr.area} onChange={(e) => set('area', e.target.value)} placeholder={T(lang, 'مثلاً المعادي', 'e.g. Maadi')} />
                  </Field>
                </div>
                <Field label={T(lang, 'اسم الشارع', 'Street')}>
                  <input className="input" value={addr.street} onChange={(e) => set('street', e.target.value)} placeholder={T(lang, 'مثلاً شارع 9', 'e.g. Street 9')} />
                </Field>
              </div>
            </div>

            <div className="card" style={{ marginTop: 12 }}>
              <div className="tiny">{T(lang, 'الفرع اللي هيوصّلك (حسب عنوانك)', 'Branch that will deliver to you')}</div>
              <div className="row between" style={{ marginTop: 8 }}>
                <div>
                  <div className="h3">{matched ? T(lang, matched.nameAr, matched.nameEn) : T(lang, branch.nameAr, branch.nameEn)}</div>
                  <div className="tiny" style={{ marginTop: 4 }}>
                    {matched ? T(lang, matched.areaAr, matched.areaEn) : T(lang, 'حدد المنطقة فوق', 'Set the area above')}
                  </div>
                </div>
                <span className="badge accent">{T(lang, 'تلقائي', 'Auto')}</span>
              </div>
              <div className="divider" />
              <div className="kv muted">
                <span>{T(lang, 'رسوم التوصيل', 'Delivery fee')}</span>
                <b>{money(config.settings.deliveryFee)} {cur(config, lang)}</b>
              </div>
              <div className="tiny" style={{ marginTop: 4 }}>{T(lang, 'رسوم التوصيل هتتضاف على الفاتورة', 'The delivery fee is added to the bill')}</div>
            </div>
          </>
        ) : (
          <>
            <div className="h3" style={{ marginBottom: 10 }}>{T(lang, 'اختر الفرع', 'Choose a branch')}</div>
            <div className="stack">
              {config.branches.map((b) => (
                <div key={b.id} className={'card selectable' + (b.id === fulfilment.branchId ? ' selected' : '')} onClick={() => actions.setBranch(b.id)}>
                  <div className="row between">
                    <div>
                      <div className="h3">{T(lang, b.nameAr, b.nameEn)}</div>
                      <div className="tiny" style={{ marginTop: 4 }}>{T(lang, b.addressAr, b.addressEn)}</div>
                    </div>
                    {b.id === fulfilment.branchId && <Check size={18} color="var(--gold)" />}
                  </div>
                  <div className="row" style={{ gap: 12, marginTop: 10 }}>
                    <span className="tiny row" style={{ gap: 5 }}><Clock size={12} /> {b.eta} {T(lang, 'دقيقة', 'min')}</span>
                    <span className="tiny row" style={{ gap: 5 }}><Phone size={12} /> <span className="ltr">{b.phone}</span></span>
                    {!b.open && <span className="badge off">{T(lang, 'مقفول', 'Closed')}</span>}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {err && <div className="tiny" style={{ color: '#ffb3a8', marginTop: 10 }}>{err}</div>}
        <button className="btn primary" style={{ marginTop: 14 }} onClick={continueToMenu}>
          {T(lang, 'تأكيد ومتابعة للمنيو', 'Confirm and continue')}
        </button>
      </div>
    </>
  )
}

/* ------------------------------------------------------------- menu */
export function Menu({ go }) {
  const s = useApp()
  const { config, lang, fulfilment } = s
  const ctx = useAppCtx()
  const totals = cartTotals(s)
  const [cat, setCat] = useState('all')
  const [q, setQ] = useState('')

  const branch = config.branches.find((b) => b.id === fulfilment.branchId) || config.branches[0]
  const visible = config.items.filter((i) => !i.hidden)
  const list = q.trim()
    ? visible.filter((i) => (i.ar + ' ' + i.en).toLowerCase().includes(q.trim().toLowerCase()))
    : cat === 'all'
      ? visible
      : visible.filter((i) => i.cat === cat)

  const rows = list.map((it) => {
    const c = config.categories.find((x) => x.id === it.cat)
    return (
      <div key={it.id} className="item-row" onClick={() => ctx.openItem(it.id)}>
        <ItemThumb catIcon={c?.icon} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="row" style={{ gap: 6, flexWrap: 'wrap' }}>
            <span className="item-title">{T(lang, it.ar, it.en)}</span>
            <TagBadge lang={lang} tag={it.tag} />
          </div>
          <div className="item-desc">{T(lang, it.dar, it.den)}</div>
          <div className="row between" style={{ marginTop: 8 }}>
            <div className="row" style={{ gap: 8 }}>
              <Price cfg={config} lang={lang} value={it.price} />
              {it.weight && <span className="tiny">{wt(it.weight, lang)}</span>}
            </div>
            <span className="addbtn"><Plus size={17} /></span>
          </div>
        </div>
      </div>
    )
  })

  return (
    <>
      <TopBar cfg={config} lang={lang} onLang={() => actions.setLang(lang === 'ar' ? 'en' : 'ar')} cartCount={totals.count} onCart={() => go('/cart')} title={T(lang, config.brand.nameAr, config.brand.nameEn)} />
      <div className="screen">
        <div className="card flat" style={{ padding: 12, display: 'flex', alignItems: 'center', gap: 10 }}>
          <MapPin size={15} color="var(--gold)" />
          <div style={{ flex: 1 }}>
            <div className="small" style={{ fontWeight: 800 }}>{T(lang, branch.nameAr, branch.nameEn)}</div>
            <div className="tiny">{modeLabel(lang, fulfilment.mode || 'pickup')} · {branch.eta} {T(lang, 'دقيقة', 'min')}</div>
          </div>
          <button className="link" onClick={() => go('/method')}>{T(lang, 'تغيير', 'Change')}</button>
        </div>

        <div style={{ position: 'relative', marginTop: 12 }}>
          <input className="input" placeholder={T(lang, 'دوّر على صنف…', 'Search dishes…')} value={q} onChange={(e) => setQ(e.target.value)} style={{ paddingInlineStart: 42 }} />
          <Search size={16} style={{ position: 'absolute', insetInlineStart: 15, top: 17, color: 'var(--muted-2)' }} />
        </div>

        <div className="chips" style={{ marginTop: 12 }}>
          <button className={'chip' + (cat === 'all' && !q ? ' active' : '')} onClick={() => { setQ(''); setCat('all') }}>
            {T(lang, 'كل الأقسام', 'All')}
          </button>
          {config.categories.map((c) => (
            <button key={c.id} className={'chip' + (cat === c.id && !q ? ' active' : '')} onClick={() => { setQ(''); setCat(c.id) }}>
              <CatIcon icon={c.icon} size={14} /> {T(lang, c.nameAr, c.nameEn)}
            </button>
          ))}
        </div>

        <div className="stack" style={{ marginTop: 12 }}>
          {rows.length ? rows : <div className="empty">{T(lang, 'المنيو هيظهر هنا قريباً.', 'The menu will show up here.')}</div>}
        </div>

        {!q && list.length > 0 && list.every((i) => i.sample) && (
          <div className="card flat" style={{ marginTop: 14, borderStyle: 'dashed' }}>
            <div className="tiny" style={{ lineHeight: 1.9 }}>
              {T(lang, 'الأصناف دي عينة عشان تشوف الشكل — من لوحة التحكم تضيف منيو المطعم الحقيقي.', 'These are sample items so you can see the layout — add the real menu from the admin.')}
            </div>
          </div>
        )}
      </div>
    </>
  )
}

/* ------------------------------------------------------------- item sheet */
export function ItemSheet({ itemId, onClose }) {
  const s = useApp()
  const { config, lang } = s
  const ctx = useAppCtx()
  const item = config.items.find((i) => i.id === itemId)
  const cat = config.categories.find((c) => c.id === item?.cat)
  const [qty, setQty] = useState(1)
  const [opts, setOpts] = useState([])
  const [notes, setNotes] = useState('')

  if (!item) return null
  const extras = opts.reduce((t, id) => t + (extraOptions.find((o) => o.id === id)?.price || 0), 0)
  const total = (item.price + extras) * qty
  const toggle = (id) => setOpts((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]))

  return (
    <Sheet onClose={onClose}>
      <ItemThumb catIcon={cat?.icon} size="lg" />
      <div className="row between" style={{ marginTop: 14, alignItems: 'flex-start' }}>
        <div>
          <div className="h2">{T(lang, item.ar, item.en)}</div>
          <div className="tiny" style={{ marginTop: 6 }}>
            {T(lang, cat?.nameAr, cat?.nameEn)}
            {item.weight ? ' · ' + wt(item.weight, lang) : ''}
          </div>
        </div>
        <div className="row" style={{ gap: 6 }}>
          {item.sample && <SampleBadge lang={lang} />}
          <TagBadge lang={lang} tag={item.tag} />
        </div>
      </div>
      <p className="small muted" style={{ marginTop: 10, lineHeight: 1.8 }}>{T(lang, item.dar, item.den)}</p>

      <div className="divider" />
      <div className="label" style={{ marginBottom: 8 }}>{T(lang, 'إضافات', 'Extras')}</div>
      <div className="stack">
        {extraOptions.map((o) => (
          <div key={o.id} className="row between" style={{ padding: '3px 0' }} onClick={() => toggle(o.id)}>
            <span className="row" style={{ gap: 9 }}>
              <span style={{ width: 22, height: 22, borderRadius: 7, display: 'grid', placeItems: 'center', border: '1px solid ' + (opts.includes(o.id) ? 'var(--gold)' : 'var(--line-strong)'), background: opts.includes(o.id) ? 'rgba(246,189,75,.22)' : 'transparent', color: 'var(--gold)' }}>
                {opts.includes(o.id) && <Check size={13} />}
              </span>
              <span className="small">{T(lang, o.ar, o.en)}</span>
            </span>
            <span className="tiny">+{money(o.price)}</span>
          </div>
        ))}
      </div>

      <div className="divider" />
      <Field label={T(lang, 'ملاحظاتك على الصنف', 'Item notes')}>
        <textarea className="input" style={{ minHeight: 64 }} placeholder={T(lang, 'مثلاً: من غير بصل', 'e.g. no onions')} value={notes} onChange={(e) => setNotes(e.target.value)} />
      </Field>

      <div className="row between" style={{ marginTop: 16 }}>
        <Stepper value={qty} onChange={(v) => setQty(Math.max(1, v))} />
        <div style={{ textAlign: 'end' }}>
          <div className="tiny">{T(lang, 'الإجمالي', 'Total')}</div>
          <Price cfg={config} lang={lang} value={total} big />
        </div>
      </div>

      <button className="btn primary" style={{ marginTop: 16 }} onClick={() => { actions.addLine(item.id, qty, opts, notes); ctx.toast(T(lang, 'اتضاف للسلة', 'Added to cart')); onClose() }}>
        <Plus size={17} /> {T(lang, 'أضف للسلة', 'Add to cart')}
      </button>
    </Sheet>
  )
}

/* ------------------------------------------------------------- cart */
export function Cart({ go }) {
  const s = useApp()
  const { config, lang, cart, fulfilment, session } = s
  const totals = cartTotals(s)
  const branch = config.branches.find((b) => b.id === fulfilment.branchId) || config.branches[0]
  const belowMin = totals.subtotal > 0 && totals.subtotal < config.settings.minOrder

  const place = () => {
    if (!fulfilment.mode) return go('/method')
    if (belowMin) return
    const order = actions.placeOrder({ customer: { name: session?.name || '', phone: '' }, notes: cart.notes })
    go('/confirm/' + order.id)
  }

  return (
    <>
      <TopBar cfg={config} lang={lang} onBack={() => go('/menu')} onLang={() => actions.setLang(lang === 'ar' ? 'en' : 'ar')} title={T(lang, 'سلة الطلبات', 'Your cart')} />
      <div className="screen">
        {cart.lines.length === 0 ? (
          <div className="empty" style={{ marginTop: 16 }}>
            <ShoppingBag size={22} style={{ marginBottom: 10 }} />
            <div>{T(lang, 'السلة فاضية، اختار أصناف من المنيو.', 'Your cart is empty, pick items from the menu.')}</div>
            <button className="btn ghost sm" style={{ marginTop: 14, marginInline: 'auto' }} onClick={() => go('/menu')}>
              {T(lang, 'افتح المنيو', 'Open the menu')}
            </button>
          </div>
        ) : (
          <>
            <div className="card flat" style={{ padding: 12, display: 'flex', alignItems: 'center', gap: 10 }}>
              <MapPin size={15} color="var(--gold)" />
              <div style={{ flex: 1 }}>
                <div className="small" style={{ fontWeight: 800 }}>{T(lang, branch.nameAr, branch.nameEn)}</div>
                <div className="tiny">{modeLabel(lang, fulfilment.mode || 'pickup')}</div>
              </div>
              <button className="link" onClick={() => go('/method')}>{T(lang, 'تغيير', 'Change')}</button>
            </div>

            <div className="stack" style={{ marginTop: 12 }}>
              {cart.lines.map((l) => (
                <div key={l.lineId} className="card" style={{ padding: 12 }}>
                  <div className="row" style={{ alignItems: 'flex-start' }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className="item-title">{T(lang, l.ar, l.en)}</div>
                      {l.opts.length > 0 && (
                        <div className="tiny" style={{ marginTop: 4 }}>
                          {l.opts.map((id) => { const o = extraOptions.find((x) => x.id === id); return T(lang, o?.ar, o?.en) }).join(' · ')}
                        </div>
                      )}
                      {l.notes ? <div className="tiny" style={{ marginTop: 4 }}>«{l.notes}»</div> : null}
                      <div style={{ marginTop: 10 }}><Price cfg={config} lang={lang} value={l.unitPrice * l.qty} /></div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}>
                      <Stepper value={l.qty} onChange={(v) => actions.setQty(l.lineId, v)} />
                      <button className="tiny" onClick={() => actions.setQty(l.lineId, 0)}>{T(lang, 'شيل الصنف', 'Remove')}</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="card" style={{ marginTop: 12 }}>
              <Field label={T(lang, 'ملاحظات على الطلب', 'Order notes')}>
                <textarea className="input" style={{ minHeight: 64 }} placeholder={T(lang, 'أي حاجة تحب تقولها للمطعم', 'Anything for the kitchen')} value={cart.notes} onChange={(e) => actions.setCartNotes(e.target.value)} />
              </Field>
            </div>

            <div className="card" style={{ marginTop: 12 }}>
              <div className="kv muted"><span>{T(lang, 'إجمالي الأصناف', 'Subtotal')}</span><b>{money(totals.subtotal)} {cur(config, lang)}</b></div>
              <div className="kv muted"><span>{T(lang, 'رسوم التوصيل', 'Delivery fee')}</span><b>{totals.fee ? money(totals.fee) + ' ' + cur(config, lang) : T(lang, 'مجاناً', 'Free')}</b></div>
              <div className="divider" style={{ margin: '10px 0' }} />
              <div className="kv total"><span>{T(lang, 'الإجمالي', 'Total')}</span><b>{money(totals.total)} {cur(config, lang)}</b></div>
            </div>

            {belowMin && (
              <div className="tiny" style={{ color: 'var(--gold)', marginTop: 10 }}>
                {T(lang, `أقل أوردر ${money(config.settings.minOrder)} ${cur(config, lang)}`, `Minimum order ${money(config.settings.minOrder)}`)}
              </div>
            )}

            <button className="btn primary" style={{ marginTop: 14 }} onClick={place} disabled={belowMin}>
              {T(lang, 'تأكيد الطلب', 'Place order')}
            </button>
            <button className="btn quiet" onClick={() => actions.clearCart()}>{T(lang, 'تفريغ السلة', 'Empty cart')}</button>
          </>
        )}
      </div>
    </>
  )
}

/* ------------------------------------------------------------- confirm */
export function Confirm({ id, go }) {
  const s = useApp()
  const { config, lang, orders } = s
  const order = orders.find((o) => o.id === id) || orders[0]
  if (!order) return <div className="screen" style={{ paddingTop: 30 }}><div className="empty">{T(lang, 'الطلب مش موجود', 'Order not found')}</div></div>
  const branch = config.branches.find((b) => b.id === order.branchId) || config.branches[0]
  const t = orderTotal(order, config)

  return (
    <div className="screen" style={{ paddingTop: 30, textAlign: 'center' }}>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <div style={{ width: 78, height: 78, borderRadius: 26, display: 'grid', placeItems: 'center', background: 'rgba(246,189,75,.18)', border: '1px solid rgba(246,189,75,.5)', color: 'var(--gold)' }}>
          <Check size={36} />
        </div>
      </div>
      <div className="h1" style={{ marginTop: 16 }}>{T(lang, 'طلبك وصل! هنبدأ نجهزه', 'Order received! We are on it')}</div>
      <div className="tiny" style={{ marginTop: 8 }}>{T(lang, 'رقم الطلب', 'Order no.')} #{order.number} · {T(lang, branch.nameAr, branch.nameEn)}</div>

      <div className="card" style={{ marginTop: 18, textAlign: 'start' }}>
        <div className="row between">
          <div>
            <div className="tiny">{modeLabel(lang, order.mode)}</div>
            <div className="h3" style={{ marginTop: 4 }}>
              {order.mode === 'delivery' ? `${branch.eta} ${T(lang, 'دقيقة', 'min')}` : order.mode === 'dinein' ? `${T(lang, 'ترابيزة', 'Table')} ${order.table}` : `${config.settings.prepMinutes} ${T(lang, 'دقيقة', 'min')}`}
            </div>
          </div>
          <Clock size={20} color="var(--gold)" />
        </div>
        <div className="divider" />
        {order.lines.map((l) => (
          <div key={l.lineId} className="kv muted"><span>{l.qty}× {T(lang, l.ar, l.en)}</span><b>{money(l.unitPrice * l.qty)}</b></div>
        ))}
        <div className="divider" style={{ margin: '10px 0' }} />
        <div className="kv total"><span>{T(lang, 'الإجمالي', 'Total')}</span><b>{money(t.total)} {cur(config, lang)}</b></div>
      </div>

      <button className="btn primary" style={{ marginTop: 16 }} onClick={() => go('/orders/' + order.id)}>{T(lang, 'تتبّع الطلب', 'Track order')}</button>
      <button className="btn ghost" style={{ marginTop: 10 }} onClick={() => go('/menu')}>{T(lang, 'المنيو', 'Back to menu')}</button>
    </div>
  )
}

/* ------------------------------------------------------------- orders */
export function Orders({ go }) {
  const s = useApp()
  const { config, lang, orders } = s
  const list = [...orders].sort((a, b) => b.createdAt - a.createdAt)

  return (
    <>
      <TopBar cfg={config} lang={lang} onLang={() => actions.setLang(lang === 'ar' ? 'en' : 'ar')} title={T(lang, 'طلباتي', 'My orders')} />
      <div className="screen">
        <div className="stack">
          {list.length === 0 && (
            <div className="empty" style={{ marginTop: 10 }}>
              <ReceiptText size={22} style={{ marginBottom: 10 }} />
              <div>{T(lang, 'مفيش طلبات لسه — اطلب من المنيو وهتلاقيه هنا.', 'No orders yet — order from the menu and it shows up here.')}</div>
              <button className="btn ghost sm" style={{ marginTop: 14, marginInline: 'auto' }} onClick={() => go('/menu')}>{T(lang, 'افتح المنيو', 'Open the menu')}</button>
            </div>
          )}
          {list.map((o) => {
            const branch = config.branches.find((b) => b.id === o.branchId)
            const t = orderTotal(o, config)
            return (
              <div key={o.id} className="card selectable" onClick={() => go('/orders/' + o.id)}>
                <div className="row between">
                  <div className="row" style={{ gap: 8 }}>
                    <span className="h3">#{o.number}</span>
                    <span className="tiny">{T(lang, branch?.nameAr, branch?.nameEn)}</span>
                  </div>
                  <StatusPill lang={lang} status={o.status} meta={statusMeta} />
                </div>
                <div className="tiny" style={{ marginTop: 8 }}>
                  {fmtDay(o.createdAt, lang)} · {fmtTime(o.createdAt, lang)} · {o.lines.reduce((c, l) => c + l.qty, 0)} {T(lang, 'صنف', 'items')} · {modeLabel(lang, o.mode)}
                </div>
                <div className="row between" style={{ marginTop: 10 }}>
                  <span className="tiny">{o.customer?.name}</span>
                  <Price cfg={config} lang={lang} value={t.total} />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}

export function OrderDetail({ id, go }) {
  const s = useApp()
  const { config, lang, orders } = s
  const order = orders.find((o) => o.id === id)
  if (!order) return <div className="screen" style={{ paddingTop: 30 }}><div className="empty">{T(lang, 'الطلب مش موجود', 'Order not found')}</div></div>
  const branch = config.branches.find((b) => b.id === order.branchId)
  const t = orderTotal(order, config)
  const flow = order.mode === 'delivery' ? ['new', 'preparing', 'onway', 'done'] : ['new', 'preparing', 'done']
  const idx = order.status === 'canceled' ? -1 : flow.indexOf(order.status)

  return (
    <>
      <TopBar cfg={config} lang={lang} onBack={() => go('/orders')} onLang={() => actions.setLang(lang === 'ar' ? 'en' : 'ar')} title={'#' + order.number} />
      <div className="screen">
        <div className="row between">
          <StatusPill lang={lang} status={order.status} meta={statusMeta} />
          <span className="tiny">{fmtDay(order.createdAt, lang)} · {fmtTime(order.createdAt, lang)}</span>
        </div>

        <div className="card" style={{ marginTop: 12 }}>
          <div className="timeline">
            {flow.map((st, i) => (
              <div key={st} className={'tl-step' + (i <= idx ? ' done' : '')}>
                <div className="tl-dot">{i <= idx ? <Check size={12} /> : <span style={{ width: 6, height: 6, borderRadius: 3, background: 'var(--muted-2)' }} />}</div>
                <div>
                  <div className="small" style={{ fontWeight: i <= idx ? 800 : 500, color: i <= idx ? '#fff' : 'var(--muted-2)' }}>
                    {T(lang, statusMeta[st].ar, statusMeta[st].en)}
                  </div>
                  <div className="tiny">{T(lang, branch?.nameAr, branch?.nameEn)} · {modeLabel(lang, order.mode)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card" style={{ marginTop: 12 }}>
          <div className="h3" style={{ marginBottom: 8 }}>{T(lang, 'الطلب', 'Items')}</div>
          {order.lines.map((l) => (
            <div key={l.lineId} className="kv muted"><span>{l.qty}× {T(lang, l.ar, l.en)}</span><b>{money(l.unitPrice * l.qty)}</b></div>
          ))}
          <div className="divider" style={{ margin: '10px 0' }} />
          <div className="kv muted"><span>{T(lang, 'رسوم التوصيل', 'Delivery fee')}</span><b>{t.fee ? money(t.fee) : T(lang, 'مجاناً', 'Free')}</b></div>
          <div className="kv total"><span>{T(lang, 'الإجمالي', 'Total')}</span><b>{money(t.total)} {cur(config, lang)}</b></div>
        </div>

        <div className="card" style={{ marginTop: 12 }}>
          <div className="h3" style={{ marginBottom: 8 }}>{T(lang, 'بيانات الطلب', 'Details')}</div>
          <div className="kv"><span className="muted">{T(lang, 'العميل', 'Customer')}</span><b>{order.customer?.name}</b></div>
          {order.address && <div className="kv"><span className="muted">{T(lang, 'العنوان', 'Address')}</span><b>{order.address.area} · {order.address.street} · {order.address.house}</b></div>}
          {order.table && <div className="kv"><span className="muted">{T(lang, 'الترابيزة', 'Table')}</span><b>{order.table}</b></div>}
          {order.notes ? <div className="kv"><span className="muted">{T(lang, 'ملاحظات', 'Notes')}</span><b>{order.notes}</b></div> : null}
        </div>

        <button className="btn ghost" style={{ marginTop: 14 }} onClick={() => go('/menu')}>{T(lang, 'اطلب تاني', 'Order again')}</button>
      </div>
    </>
  )
}

/* ------------------------------------------------------------- account */
export function Account({ go }) {
  const s = useApp()
  const { config, lang, session, orders, fulfilment } = s
  const branch = config.branches.find((b) => b.id === fulfilment.branchId)

  return (
    <>
      <TopBar cfg={config} lang={lang} onLang={() => actions.setLang(lang === 'ar' ? 'en' : 'ar')} title={T(lang, 'حسابي', 'My account')} />
      <div className="screen">
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'center' }}><Brand cfg={config} lang={lang} /></div>
          <div className="h2" style={{ marginTop: 10 }}>{session?.name || T(lang, 'عميل تجريبي', 'Demo guest')}</div>
          <div className="tiny" style={{ marginTop: 4 }}>{T(lang, session?.role === 'admin' ? 'مدير المطعم' : 'عميل', session?.role === 'admin' ? 'Manager' : 'Customer')}</div>
        </div>

        <div className="card" style={{ marginTop: 12 }}>
          <div className="kv"><span className="muted">{T(lang, 'عدد الطلبات', 'Orders')}</span><b>{orders.length}</b></div>
          <div className="kv"><span className="muted">{T(lang, 'الفرع', 'Branch')}</span><b>{T(lang, branch?.nameAr, branch?.nameEn)}</b></div>
          <div className="kv"><span className="muted">{T(lang, 'طريقة الاستلام', 'Fulfilment')}</span><b>{modeLabel(lang, fulfilment.mode || 'pickup')}</b></div>
        </div>

        {session?.role === 'admin' && (
          <button className="btn ghost" style={{ marginTop: 12 }} onClick={() => go('/admin')}>
            <Utensils size={16} /> {T(lang, 'لوحة التحكم', 'Admin panel')}
          </button>
        )}
        <button className="btn ghost" style={{ marginTop: 10 }} onClick={() => go('/method')}>
          {T(lang, 'تغيير طريقة الاستلام', 'Change order method')}
        </button>
        <button className="btn danger" style={{ marginTop: 10 }} onClick={() => { actions.logout(); go('/login') }}>
          <LogOut size={16} /> {T(lang, 'تسجيل الخروج', 'Sign out')}
        </button>

        <p className="tiny" style={{ textAlign: 'center', marginTop: 16 }}>
          {T(lang, 'نسخة تجريبية — البيانات بتتحفظ على الجهاز ده بس', 'Demo build — data stays on this device only')}
        </p>
      </div>
    </>
  )
}
