import { useSyncExternalStore } from 'react'
import { defaultConfig } from './config'

const KEY = 'tabkhana.demo.v2'
const HOUR = 3600e3
const clone = (v) => JSON.parse(JSON.stringify(v))

function line(cfg, itemId, qty, opts = [], notes = '') {
  const item = cfg.items.find((i) => i.id === itemId)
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
  const mk = (o) => o
  return [
    mk({
      id: 'ord-1048',
      number: 1048,
      branchId: b[0].id,
      mode: 'delivery',
      customer: { name: 'منة الله حسن', phone: '0100 111 2233' },
      address: { area: 'المعادي', street: 'شارع 12', building: '8', floor: '3', apt: '12', landmark: 'جنب الصيدلية' },
      lines: [line(cfg, 'sw3', 2), line(cfg, 'mz1', 1), line(cfg, 'dr4', 2)],
      notes: 'من غير بصل',
      status: 'new',
      createdAt: now - 0.3 * HOUR,
      statusLog: [{ status: 'new', at: now - 0.3 * HOUR }]
    }),
    mk({
      id: 'ord-1047',
      number: 1047,
      branchId: b[1].id,
      mode: 'pickup',
      customer: { name: 'كريم عبد الله', phone: '0111 222 3344' },
      address: null,
      lines: [line(cfg, 'gr1', 1), line(cfg, 'mn1', 2), line(cfg, 'ds1', 1)],
      notes: '',
      status: 'preparing',
      createdAt: now - 1.1 * HOUR,
      statusLog: [
        { status: 'new', at: now - 1.1 * HOUR },
        { status: 'preparing', at: now - 0.7 * HOUR }
      ]
    }),
    mk({
      id: 'ord-1046',
      number: 1046,
      branchId: b[0].id,
      mode: 'delivery',
      customer: { name: 'سارة إبراهيم', phone: '0122 333 4455' },
      address: { area: 'المعادي', street: 'شارع 216', building: '21', floor: '6', apt: '3', landmark: 'عمارة زجاج' },
      lines: [line(cfg, 'sw4', 3), line(cfg, 'mz6', 1), line(cfg, 'dr3', 2)],
      notes: 'الشاورما حار',
      status: 'onway',
      createdAt: now - 2.4 * HOUR,
      statusLog: [
        { status: 'new', at: now - 2.4 * HOUR },
        { status: 'preparing', at: now - 2.1 * HOUR },
        { status: 'onway', at: now - 0.8 * HOUR }
      ]
    }),
    mk({
      id: 'ord-1045',
      number: 1045,
      branchId: b[0].id,
      mode: 'delivery',
      customer: { name: 'أحمد سامي', phone: '0106 555 6677' },
      address: { area: 'دار السلام', street: 'شارع الفيوم', building: '14', floor: '2', apt: '5', landmark: 'أمام المسجد' },
      lines: [line(cfg, 'mn3', 1), line(cfg, 'mn7', 1), line(cfg, 'ds2', 2)],
      notes: '',
      status: 'done',
      createdAt: now - 26 * HOUR,
      statusLog: [
        { status: 'new', at: now - 26 * HOUR },
        { status: 'preparing', at: now - 25.7 * HOUR },
        { status: 'onway', at: now - 25.2 * HOUR },
        { status: 'done', at: now - 24.5 * HOUR }
      ]
    }),
    mk({
      id: 'ord-1044',
      number: 1044,
      branchId: b[1].id,
      mode: 'pickup',
      customer: { name: 'ياسمين فؤاد', phone: '0128 777 8899' },
      address: null,
      lines: [line(cfg, 'sw1', 2), line(cfg, 'dr1', 2)],
      notes: 'كبدة زيادة شطة',
      status: 'done',
      createdAt: now - 30 * HOUR,
      statusLog: [
        { status: 'new', at: now - 30 * HOUR },
        { status: 'preparing', at: now - 29.8 * HOUR },
        { status: 'done', at: now - 29.3 * HOUR }
      ]
    }),
    mk({
      id: 'ord-1043',
      number: 1043,
      branchId: b[2].id,
      mode: 'delivery',
      customer: { name: 'محمود الشريف', phone: '0109 444 3322' },
      address: { area: 'الشيخ زايد', street: 'الحي الأول', building: '4', floor: '1', apt: '2', landmark: 'بجوار النادي' },
      lines: [line(cfg, 'gr2', 2), line(cfg, 'mz3', 1)],
      notes: '',
      status: 'canceled',
      createdAt: now - 50 * HOUR,
      statusLog: [
        { status: 'new', at: now - 50 * HOUR },
        { status: 'canceled', at: now - 49.6 * HOUR }
      ]
    })
  ]
}

function seedState() {
  const config = clone(defaultConfig)
  return {
    config,
    orders: [],
    cart: { lines: [], notes: '' },
    fulfilment: { mode: null, branchId: config.branches[0].id, table: '', address: { house: '', street: '', area: '' }, located: false },
    session: null,
    lang: 'ar'
  }
}

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return seedState()
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return seedState()
    const merged = { ...seedState(), ...parsed }
    if (!merged.config || !merged.config.brand) merged.config = seedState().config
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
