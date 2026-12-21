import { useSyncExternalStore } from 'react'
import { defaultConfig } from './config'

const KEY = 'tabkhana.demo.v3'
const DEMO_CLOCK_HOURS = 4
const HOUR = 3600e3
const clone = (v) => JSON.parse(JSON.stringify(v))

function line(cfg, itemId, qty, opts = [], notes = '') {
  const item = cfg.items.find((i) => i.id === itemId) || cfg.items[0]
  const extra = opts.reduce((s, id) => s + (extraPrice(id)), 0)
  return {
    lineId: `${itemId}-${Math.random().toString(36).slice(2, 8)}`,
    itemId,
    ar: item.ar,
    en: item.en,
    unitPrice: item.price + extra,
    qty,
    opts,
    notes
  }
}

function extraPrice(id) {
  const map = { 'opt-cheese': 10, 'opt-spicy': 5, 'opt-extra-bread': 5 }
  return map[id] || 0
}

function seedOrders(cfg) {
  const now = Date.now()
  const b = cfg.branches
  const br = (i) => (b[i] || b[0]).id
  const flow = {
    new: ['new'],
    preparing: ['new', 'preparing'],
    onway: ['new', 'preparing', 'onway'],
    done: ['new', 'preparing', 'onway', 'done'],
    canceled: ['new', 'canceled']
  }
  const mk = (num, hoursAgo, branchIdx, mode, name, phone, address, lines, status, notes) => {
    const at = now - hoursAgo * HOUR
    const steps = flow[status] || ['new']
    return {
      id: 'ord-' + num,
      number: num,
      branchId: br(branchIdx),
      mode,
      customer: { name, phone },
      address: mode === 'delivery' ? address : null,
      table: '',
      lines,
      notes: notes || '',
      status,
      createdAt: at,
      statusLog: steps.map((st, i) => ({ status: st, at: at + i * 0.25 * HOUR })),
      demo: true
    }
  }
  const addr = (area, street, building, floor, apt, landmark) => ({ area, street, building, floor, apt, landmark })

  return [
    mk(1052, 0.2, 0, 'delivery', 'منة الله حسن', '0100 000 1122', addr('المعادي', 'شارع 12', '8', '3', '12', 'جنب الصيدلية'),
      [line(cfg, 'it5', 2), line(cfg, 'it1', 1), line(cfg, 'it13', 2)], 'new', 'من غير بصل'),
    mk(1051, 0.5, 1, 'pickup', 'كريم عبد الله', '0100 000 2233', null,
      [line(cfg, 'it6', 1), line(cfg, 'it2', 1), line(cfg, 'it14', 1)], 'new', ''),
    mk(1050, 0.9, 0, 'delivery', 'سارة إبراهيم', '0100 000 3344', addr('دار السلام', 'شارع الفيوم', '14', '2', '5', 'أمام المسجد'),
      [line(cfg, 'it7', 1), line(cfg, 'it1', 1), line(cfg, 'it13', 2)], 'preparing', 'الكفتة حارة'),
    mk(1049, 1.4, 0, 'delivery', 'أحمد سامي', '0100 000 4455', addr('المعادي', 'شارع 216', '21', '6', '3', 'عمارة زجاج'),
      [line(cfg, 'it10', 2), line(cfg, 'it13', 2), line(cfg, 'it12', 1)], 'preparing', ''),
    mk(1048, 2.1, 1, 'delivery', 'ياسمين فؤاد', '0100 000 5566', addr('المقطم', 'الهضبة الوسطى', '6', '1', '4', 'بجوار النادي'),
      [line(cfg, 'it5', 1), line(cfg, 'it9', 1), line(cfg, 'it11', 1)], 'onway', ''),
    mk(1047, 2.8, 1, 'pickup', 'محمود الشريف', '0100 000 6677', null,
      [line(cfg, 'it6', 2), line(cfg, 'it4', 1), line(cfg, 'it15', 1)], 'onway', ''),
    mk(1046, 3.4, 1, 'delivery', 'نورهان عادل', '0100 000 7788', addr('مدينة نصر', 'عباس العقاد', '33', '4', '7', 'أمام المول'),
      [line(cfg, 'it8', 2), line(cfg, 'it2', 1), line(cfg, 'it14', 1)], 'done', ''),
    mk(1045, 3.9, 0, 'pickup', 'مصطفى كامل', '0100 000 8899', null,
      [line(cfg, 'it9', 1), line(cfg, 'it3', 1), line(cfg, 'it13', 1)], 'done', ''),
    mk(1044, 4.3, 0, 'delivery', 'هبة مجدي', '0100 000 9900', addr('الزهراء', 'شارع 100', '9', '2', '6', 'خلف البنزينة'),
      [line(cfg, 'it7', 2), line(cfg, 'it1', 1), line(cfg, 'it12', 2)], 'done', ''),
    mk(1043, 4.7, 0, 'delivery', 'طارق فتحي', '0100 000 1010', addr('المعادي', 'شارع 77', '5', '3', '9', 'فوق المخبز'),
      [line(cfg, 'it5', 1), line(cfg, 'it13', 1)], 'canceled', 'العميل غيّر رأيه'),
    mk(1042, 6.5, 1, 'delivery', 'رنا سعيد', '0100 000 2020', addr('مصر الجديدة', 'شارع الميرغني', '11', '1', '2', 'بجوار المدرسة'),
      [line(cfg, 'it6', 1), line(cfg, 'it11', 1), line(cfg, 'it14', 2)], 'done', ''),
    mk(1041, 26, 0, 'pickup', 'عمرو حسن', '0100 000 3030', null,
      [line(cfg, 'it10', 1), line(cfg, 'it13', 2)], 'canceled', ''),
    mk(1040, 30, 0, 'delivery', 'داليا مصطفى', '0100 000 4040', addr('المعادي', 'شارع 9', '18', '5', '10', 'أمام الصيدلية'),
      [line(cfg, 'it8', 1), line(cfg, 'it2', 1), line(cfg, 'it14', 1)], 'done', '')
  ]
}

function demoSession() {
  return { role: 'admin', name: 'عرض تجريبي', at: Date.now() }
}

function seedState() {
  const config = clone(defaultConfig)
  const demo = !!config.brand.demo
  return {
    config,
    orders: demo ? seedOrders(config) : [],
    demoSeedAt: Date.now(),
    cart: { lines: [], notes: '' },
    fulfilment: { mode: null, branchId: config.branches[0].id, table: '', address: { house: '', street: '', area: '' }, located: false },
    session: demo ? demoSession() : null,
    lang: 'ar'
  }
}

// العرض التجريبي: يخلي الطلبات دايماً "النهاردة" مهما رجع الزائر بعدين.
function refreshDemoClock(s) {
  if (!s || !s.config || !s.config.brand || !s.config.brand.demo) return s
  const at = s.demoSeedAt || 0
  const delta = Date.now() - at
  if (!at || delta < DEMO_CLOCK_HOURS * HOUR) return s
  const orders = (s.orders || []).map((o) =>
    o.demo
      ? { ...o, createdAt: o.createdAt + delta, statusLog: (o.statusLog || []).map((l) => ({ ...l, at: l.at + delta })) }
      : o
  )
  return { ...s, orders, demoSeedAt: Date.now() }
}

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return seedState()
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return seedState()
    const base = seedState()
    const merged = { ...base, ...parsed }
    if (!merged.config || !merged.config.brand) merged.config = base.config
    const demo = !!(merged.config.brand && merged.config.brand.demo)
    if (demo) {
      if (!Array.isArray(merged.orders) || merged.orders.length === 0) merged.orders = seedOrders(merged.config)
      if (!merged.session) merged.session = demoSession()
      if (!merged.demoSeedAt) merged.demoSeedAt = Date.now()
      return refreshDemoClock(merged)
    }
    return merged
  } catch (e) {
    return seedState()
  }
}

let state = load()
const subs = new Set()

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch (e) {}
}

export function getState() {
  return state
}

export function setState(patch) {
  state = typeof patch === 'function' ? patch(state) : { ...state, ...patch }
  save()
  subs.forEach((s) => s())
}

function subscribe(cb) {
  subs.add(cb)
  return () => subs.delete(cb)
}

export function useApp() {
  return useSyncExternalStore(subscribe, getState, getState)
}

// ---- helpers ----------------------------------------------------------------
export function cartTotals(s) {
  const subtotal = s.cart.lines.reduce((t, l) => t + l.unitPrice * l.qty, 0)
  const fee = s.fulfilment.mode === 'delivery' && subtotal > 0 ? s.config.settings.deliveryFee : 0
  return { subtotal, fee, total: subtotal + fee, count: s.cart.lines.reduce((t, l) => t + l.qty, 0) }
}

export function orderTotal(o, cfg) {
  const subtotal = o.lines.reduce((t, l) => t + l.unitPrice * l.qty, 0)
  const fee = o.mode === 'delivery' ? cfg.settings.deliveryFee : 0
  return { subtotal, fee, total: subtotal + fee }
}

export const money = (n) => Math.round(n).toLocaleString('en-US')

// ---- actions ----------------------------------------------------------------
export const actions = {
  setLang(lang) {
    setState((s) => ({ ...s, lang }))
  },
  login(role, name) {
    setState((s) => ({ ...s, session: { role, name, at: Date.now() } }))
  },
  logout() {
    setState((s) => ({ ...s, session: null }))
  },
  setMode(mode) {
    setState((s) => ({ ...s, fulfilment: { ...s.fulfilment, mode } }))
  },
  setBranch(branchId) {
    setState((s) => ({ ...s, fulfilment: { ...s.fulfilment, branchId } }))
  },
  setTable(table) {
    setState((s) => ({ ...s, fulfilment: { ...s.fulfilment, table } }))
  },
  setAddress(patch) {
    setState((s) => ({ ...s, fulfilment: { ...s.fulfilment, address: { ...s.fulfilment.address, ...patch } } }))
  },
  setLocated(v) {
    setState((s) => ({ ...s, fulfilment: { ...s.fulfilment, located: v } }))
  },
  setCartNotes(notes) {
    setState((s) => ({ ...s, cart: { ...s.cart, notes } }))
  },
  addLine(itemId, qty, opts, notes) {
    setState((s) => {
      const cfg = s.config
      const item = cfg.items.find((i) => i.id === itemId)
      const l = line(cfg, itemId, qty, opts, notes)
      const existing = s.cart.lines.find(
        (x) => x.itemId === itemId && JSON.stringify(x.opts) === JSON.stringify(opts) && (x.notes || '') === (notes || '')
      )
      const lines = existing
        ? s.cart.lines.map((x) => (x === existing ? { ...x, qty: x.qty + qty } : x))
        : [...s.cart.lines, l]
      return { ...s, cart: { ...s.cart, lines, branchId: s.cart.branchId || item.branch } }
    })
  },
  setQty(lineId, qty) {
    setState((s) => ({
      ...s,
      cart: {
        ...s.cart,
        lines: qty <= 0 ? s.cart.lines.filter((l) => l.lineId !== lineId) : s.cart.lines.map((l) => (l.lineId === lineId ? { ...l, qty } : l))
      }
    }))
  },
  clearCart() {
    setState((s) => ({ ...s, cart: { ...s.cart, lines: [], notes: '' } }))
  },
  placeOrder(payload) {
    let created = null
    setState((s) => {
      const number = Math.max(0, ...s.orders.map((o) => o.number), 1000) + 1
      const now = Date.now()
      const o = {
        id: `ord-${number}`,
        number,
        branchId: s.fulfilment.branchId,
        mode: s.fulfilment.mode,
        customer: payload.customer,
        address: s.fulfilment.mode === 'delivery' ? s.fulfilment.address : null,
        table: s.fulfilment.mode === 'dinein' ? s.fulfilment.table : '',
        lines: s.cart.lines,
        notes: payload.notes || s.cart.notes || '',
        status: 'new',
        createdAt: now,
        statusLog: [{ status: 'new', at: now }]
      }
      created = o
      return { ...s, orders: [o, ...s.orders], cart: { ...s.cart, lines: [], notes: '' } }
    })
    return created
  },
  setOrderStatus(orderId, status) {
    setState((s) => ({
      ...s,
      orders: s.orders.map((o) =>
        o.id === orderId ? { ...o, status, statusLog: [...o.statusLog, { status, at: Date.now() }] } : o
      )
    }))
  },
  saveItem(item) {
    setState((s) => {
      const exists = s.config.items.some((i) => i.id === item.id)
      const items = exists ? s.config.items.map((i) => (i.id === item.id ? item : i)) : [...s.config.items, item]
      return { ...s, config: { ...s.config, items } }
    })
  },
  deleteItem(id) {
    setState((s) => ({ ...s, config: { ...s.config, items: s.config.items.filter((i) => i.id !== id) } }))
  },
  toggleItem(id) {
    setState((s) => ({
      ...s,
      config: { ...s.config, items: s.config.items.map((i) => (i.id === id ? { ...i, hidden: !i.hidden } : i)) }
    }))
  },
  saveBranch(branch) {
    setState((s) => {
      const exists = s.config.branches.some((b) => b.id === branch.id)
      const branches = exists
        ? s.config.branches.map((b) => (b.id === branch.id ? branch : b))
        : [...s.config.branches, branch]
      return { ...s, config: { ...s.config, branches } }
    })
  },
  toggleBranch(id) {
    setState((s) => ({
      ...s,
      config: { ...s.config, branches: s.config.branches.map((b) => (b.id === id ? { ...b, open: !b.open } : b)) }
    }))
  },
  saveBrand(patch) {
    setState((s) => ({ ...s, config: { ...s.config, brand: { ...s.config.brand, ...patch } } }))
  },
  saveSettings(patch) {
    setState((s) => ({ ...s, config: { ...s.config, settings: { ...s.config.settings, ...patch } } }))
  },
  importConfig(cfg) {
    setState((s) => ({ ...s, config: { ...s.config, ...cfg } }))
  },
  resetDemo() {
    localStorage.removeItem(KEY)
    state = seedState()
    save()
    subs.forEach((s) => s())
  }
}
