import React, { createContext, useContext } from 'react'
import {
  Salad, Sandwich, Beef, UtensilsCrossed, CakeSlice, CupSoda,
  ShoppingBag, Utensils, ReceiptText, UserRound, LayoutDashboard, ChevronRight, Plus, Minus, Check
} from 'lucide-react'

export const AppCtx = createContext({ openItem: () => {}, toast: () => {} })
export const useAppCtx = () => useContext(AppCtx)

export const T = (lang, ar, en) => (lang === 'ar' ? ar : en)

export const CAT_ICONS = { salad: Salad, sandwich: Sandwich, beef: Beef, utensils: UtensilsCrossed, cake: CakeSlice, cup: CupSoda }

export function CatIcon({ icon, size = 18 }) {
  const I = CAT_ICONS[icon] || UtensilsCrossed
  return <I size={size} strokeWidth={1.7} />
}

export const money = (n) => Math.round(n).toLocaleString('en-US')
export const wt = (w, lang) => {
  if (!w) return ''
  if (lang !== 'en') return w
  return String(w).replace(/كجم/g, 'kg').replace(/جم/g, 'g').replace(/مل/g, 'ml').replace(/لتر/g, 'L').replace(/قطعة/g, 'pcs')
}
export const cur = (cfg, lang) => (lang === 'ar' ? cfg.brand.currencyAr : cfg.brand.currencyEn)

export function Price({ cfg, lang, value, big }) {
  return (
    <span className="price" style={big ? { fontSize: 19 } : undefined}>
      {money(value)} <span className="cur">{cur(cfg, lang)}</span>
    </span>
  )
}

export function Brand({ cfg, size, lang }) {
  const big = size === 'lg'
  if (cfg.brand.logoUrl) {
    return <img src={cfg.brand.logoUrl} alt="" className={big ? 'brandmark lg' : 'brandmark'} style={{ objectFit: 'contain', background: '#fff' }} />
  }
  const mark = lang === 'en' ? (cfg.brand.nameEn || '?').slice(0, 1) : cfg.brand.monogram || (cfg.brand.nameAr || '?').slice(0, 1)
  return <div className={big ? 'brandmark lg' : 'brandmark'} aria-hidden="true">{mark}</div>
}

export function BrandBlock({ cfg, lang, large }) {
  return (
    <div className="brandblock">
      <Brand cfg={cfg} lang={lang} size={large ? 'lg' : undefined} />
      <div className={'brandword' + (large ? ' lg' : '')}>{T(lang, cfg.brand.nameAr, cfg.brand.nameEn)}</div>
      <div className="brandtag">{T(lang, cfg.brand.taglineAr, cfg.brand.taglineEn)}</div>
    </div>
  )
}

export function TopBar({ cfg, lang, onLang, cartCount, onCart, title, onBack, right }) {
  return (
    <div className="topbar">
      {onBack ? (
        <button className="iconbtn" onClick={onBack} aria-label="back">
          <ChevronRight size={18} style={{ transform: lang === 'ar' ? 'none' : 'rotate(180deg)' }} />
        </button>
      ) : (
        <Brand cfg={cfg} lang={lang} />
      )}
      <div style={{ minWidth: 0 }}>
        <div className="brandword">{title || T(lang, cfg.brand.nameAr, cfg.brand.nameEn)}</div>
      </div>
      <div className="topbar-actions">
        {right}
        <div className="langpill">
          <button className={lang === 'ar' ? 'on' : ''} onClick={() => lang !== 'ar' && onLang()}>عربي</button>
          <button className={lang === 'en' ? 'on' : ''} onClick={() => lang !== 'en' && onLang()}>EN</button>
        </div>
        {onCart && (
          <button className="iconbtn" onClick={onCart} aria-label="cart">
            <ShoppingBag size={18} />
            {cartCount > 0 && <span className="cart-dot">{cartCount}</span>}
          </button>
        )}
      </div>
    </div>
  )
}

export function BottomNav({ lang, route, role, go }) {
  const items = [
    { key: '/menu', label: T(lang, 'المنيو', 'Menu'), Icon: Utensils },
    { key: '/orders', label: T(lang, 'طلباتي', 'Orders'), Icon: ReceiptText },
    { key: '/account', label: T(lang, 'حسابي', 'Account'), Icon: UserRound },
    role === 'admin' && { key: '/admin', label: T(lang, 'لوحة التحكم', 'Admin'), Icon: LayoutDashboard }
  ].filter(Boolean)
  return (
    <div className="bottombar">
      {items.map(({ key, label, Icon }) => {
        const on = route === key || route.startsWith(key + '/')
        return (
          <button key={key} className={'navitem' + (on ? ' on' : '')} onClick={() => go(key)}>
            <Icon size={20} strokeWidth={on ? 2.2 : 1.7} />
            <span>{label}</span>
          </button>
        )
      })}
    </div>
  )
}

export function CartBar({ cfg, lang, totals, go }) {
  if (!totals.count) return null
  return (
    <div className="cartbar" onClick={() => go('/cart')}>
      <div className="cartbar-inner">
        <span className="count">{totals.count}</span>
        <span style={{ fontWeight: 900, fontSize: 13 }}>{T(lang, 'السلة', 'Cart')}</span>
        <span style={{ marginInlineStart: 'auto', fontWeight: 900, fontSize: 14 }}>
          {money(totals.total)} {cur(cfg, lang)}
        </span>
      </div>
    </div>
  )
}

export function Sheet({ children, onClose }) {
  return (
    <div className="overlay" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="handle" />
        {children}
      </div>
    </div>
  )
}

export function Field({ label, children }) {
  return (
    <label className="field">
      <span className="label">{label}</span>
      {children}
    </label>
  )
}

export function Stepper({ value, onChange }) {
  return (
    <div className="stepper">
      <button onClick={() => onChange(value - 1)} aria-label="minus"><Minus size={14} /></button>
      <span>{value}</span>
      <button onClick={() => onChange(value + 1)} aria-label="plus"><Plus size={14} /></button>
    </div>
  )
}

export function ItemThumb({ catIcon, size }) {
  return (
    <div className={size === 'lg' ? 'thumb lg' : 'thumb'}>
      <CatIcon icon={catIcon} size={size === 'lg' ? 58 : 30} />
    </div>
  )
}

export function StatusPill({ lang, status, meta }) {
  const m = meta[status]
  return <span className={'status ' + status}>{T(lang, m.ar, m.en)}</span>
}

export function SampleBadge({ lang }) {
  return <span className="badge off">{T(lang, 'عينة', 'Sample')}</span>
}

export function TagBadge({ lang, tag }) {
  if (!tag) return null
  const map = {
    popular: { ar: 'الأكثر طلباً', en: 'Popular', cls: 'accent' },
    new: { ar: 'جديد', en: 'New', cls: 'new' },
    spicy: { ar: 'حار', en: 'Spicy', cls: 'spicy' },
    light: { ar: 'خفيف', en: 'Light', cls: 'light' }
  }
  const t = map[tag]
  if (!t) return null
  return <span className={'badge ' + t.cls}>{T(lang, t.ar, t.en)}</span>
}

export const modeLabel = (lang, mode) =>
  mode === 'delivery' ? T(lang, 'دليفري', 'Delivery') : mode === 'pickup' ? T(lang, 'استلام من الفرع', 'Pickup') : T(lang, 'طلب من الصالة', 'Dine-in')

export function fmtTime(ts, lang) {
  const d = new Date(ts)
  const hh = d.getHours()
  const mm = String(d.getMinutes()).padStart(2, '0')
  const h12 = hh % 12 === 0 ? 12 : hh % 12
  const ap = hh < 12 ? T(lang, 'ص', 'AM') : T(lang, 'م', 'PM')
  return `${h12}:${mm} ${ap}`
}

export function fmtDay(ts, lang) {
  const d = new Date(ts)
  const today = new Date()
  if (d.toDateString() === today.toDateString()) return T(lang, 'النهاردة', 'Today')
  const y = new Date(today.getTime() - 86400000)
  if (d.toDateString() === y.toDateString()) return T(lang, 'أمس', 'Yesterday')
  return `${d.getDate()}/${d.getMonth() + 1}`
}

export { Check, Plus, Minus }
