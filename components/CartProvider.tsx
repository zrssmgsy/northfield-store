'use client'

import { createContext, useContext, useEffect, useMemo, useReducer, useState, type ReactNode } from 'react'
import { PRODUCTS, STORE, type Product } from '@/lib/data'

type Item = { key: string; id: string; color: string; size: string | null; qty: number }
type Line = Item & { product: Product }
type Action =
  | { type: 'load'; items: Item[] }
  | { type: 'add'; item: Item }
  | { type: 'qty'; key: string; qty: number }
  | { type: 'clear' }

function reducer(state: Item[], a: Action): Item[] {
  switch (a.type) {
    case 'load':
      return a.items
    case 'add':
      if (!state.some((i) => i.key === a.item.key)) return [...state, a.item]
      return state.map((i) => (i.key === a.item.key ? { ...i, qty: Math.min(10, i.qty + a.item.qty) } : i))
    case 'qty':
      return state.map((i) => (i.key === a.key ? { ...i, qty: Math.min(10, a.qty) } : i)).filter((i) => i.qty > 0)
    case 'clear':
      return []
  }
}

function useCartValue() {
  const [items, dispatch] = useReducer(reducer, [])
  const [open, setOpen] = useState(false)
  const [ready, setReady] = useState(false)

  // localStorage only exists in the browser, so load after the first render.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('nf-cart') || '[]')
      if (Array.isArray(saved)) dispatch({ type: 'load', items: saved })
    } catch { /* storage unavailable */ }
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    try { localStorage.setItem('nf-cart', JSON.stringify(items)) } catch { /* storage unavailable */ }
  }, [items, ready])

  return useMemo(() => {
    const lines: Line[] = items.flatMap((i) => {
      const product = PRODUCTS.find((p) => p.id === i.id)
      return product ? [{ ...i, product }] : []
    })
    const subtotal = lines.reduce((t, l) => t + l.product.price * l.qty, 0)
    const shipping = subtotal === 0 || subtotal >= STORE.freeShippingAt ? 0 : STORE.shipping
    return {
      ready, lines, subtotal, shipping, total: subtotal + shipping,
      count: lines.reduce((t, l) => t + l.qty, 0),
      open, setOpen,
      add: ({ id, color, size, qty }: Omit<Item, 'key'>) =>
        dispatch({ type: 'add', item: { key: `${id}|${color}|${size || '-'}`, id, color, size, qty } }),
      setQty: (key: string, qty: number) => dispatch({ type: 'qty', key, qty }),
      clear: () => dispatch({ type: 'clear' }),
    }
  }, [items, open, ready])
}

const Ctx = createContext<ReturnType<typeof useCartValue> | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  return <Ctx.Provider value={useCartValue()}>{children}</Ctx.Provider>
}

export function useCart() {
  const cart = useContext(Ctx)
  if (!cart) throw new Error('useCart must be used inside CartProvider')
  return cart
}
