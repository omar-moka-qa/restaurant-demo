import React, { useEffect, useState } from 'react'
import './styles.css'
import { actions, cartTotals, useApp } from './store'
import { AppCtx, BottomNav, CartBar } from './ui'
import { Splash, Login, Method, Setup, Menu, Cart, Confirm, Orders, OrderDetail, Account, ItemSheet } from './screens/customer'
import { Admin } from './screens/admin'

const getPath = (demo) => {
  const h = location.hash.replace(/^#/, '')
  if (h) return h
  return demo ? '/admin' : '/splash'
}
export const go = (p) => { location.hash = p }

const shade = (hex, f) => {
  const n = parseInt(hex.replace('#', ''), 16)
  const r = Math.max(0, Math.min(255, Math.round(((n >> 16) & 255) * f)))
  const g = Math.max(0, Math.min(255, Math.round(((n >> 8) & 255) * f)))
  const b = Math.max(0, Math.min(255, Math.round((n & 255) * f)))
  return '#' + ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')
}

export default function App() {
  const s = useApp()
  const { config, lang, session } = s
  const demo = !!config.brand.demo
  const [path, setPath] = useState(() => getPath(demo))
  const [sheet, setSheet] = useState(null)
  const [toastMsg, setToastMsg] = useState('')
  const totals = cartTotals(s)

  useEffect(() => {
    const on = () => { setPath(getPath(demo)); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', on)
    if (!location.hash) location.hash = demo ? '/admin' : '/splash'
    return () => window.removeEventListener('hashchange', on)
  }, [])

  useEffect(() => {
    const b = config.brand
    const root = document.documentElement
    root.lang = lang
    root.dir = lang === 'ar' ? 'rtl' : 'ltr'
    root.style.setProperty('--primary', b.primary || '#7d1410')
    root.style.setProperty('--primary-2', b.primaryLight || shade(b.primary || '#7d1410', 1.1))
    root.style.setProperty('--primary-3', shade(b.primary || '#7d1410', 0.82))
    root.style.setProperty('--primary-4', b.primaryDark || shade(b.primary || '#7d1410', 0.58))
    root.style.setProperty('--gold', b.gold || '#f6bd4b')
    root.style.setProperty('--accent', b.gold || '#f6bd4b')
    root.style.setProperty('--cream', '#fff7ec')
  }, [lang, config.brand.primary, config.brand.primaryLight, config.brand.primaryDark, config.brand.gold])

  useEffect(() => {
    document.title = `${lang === 'ar' ? config.brand.nameAr : config.brand.nameEn} — ${lang === 'ar' ? 'عرض تجريبي' : 'Demo'}`
  }, [lang, config.brand.nameAr, config.brand.nameEn])

  const parts = path.split('/').filter(Boolean)
  const root = parts[0] || 'splash'
  const needAuth = !['splash', 'login'].includes(root)

  useEffect(() => {
    if (!demo) {
      if (needAuth && !session) go('/login')
      return
    }
    // وضع العرض: مفيش لوجن ولا سبلاش — الزائر داخل على طول كمدير تجريبي
    if (!session) actions.login('admin', 'عرض تجريبي')
    else if (root === 'splash' || root === 'login') go('/admin')
  }, [demo, needAuth, session, root])

  const toast = (m) => { setToastMsg(m); setTimeout(() => setToastMsg(''), 1700) }
  const openItem = (id) => setSheet(id)

  let screen = null
  switch (root) {
    case 'splash': screen = demo ? null : <Splash go={go} />; break
    case 'login': screen = demo ? null : <Login go={go} />; break
    case 'method': screen = <Method go={go} />; break
    case 'setup': screen = <Setup go={go} />; break
    case 'menu': screen = <Menu go={go} />; break
    case 'cart': screen = <Cart go={go} />; break
    case 'confirm': screen = <Confirm id={parts[1]} go={go} />; break
    case 'orders': screen = parts[1] ? <OrderDetail id={parts[1]} go={go} /> : <Orders go={go} />; break
    case 'account': screen = <Account go={go} />; break
    case 'admin': screen = <Admin go={go} tab={parts[1]} />; break
    default: screen = <Menu go={go} />
  }

  const navRoots = ['menu', 'orders', 'account', 'admin']
  const showNav = navRoots.includes(root) && session
  const showCartBar = root === 'menu'

  return (
    <AppCtx.Provider value={{ openItem, toast }}>
      <div className="app-shell">
        {screen}
        {showCartBar && <CartBar cfg={config} lang={lang} totals={totals} go={go} />}
        {showNav && <BottomNav lang={lang} route={path} role={session?.role} go={go} />}
        {sheet && <ItemSheet itemId={sheet} onClose={() => setSheet(null)} />}
        {toastMsg && <div className="toast"><span>{toastMsg}</span></div>}
      </div>
    </AppCtx.Provider>
  )
}
