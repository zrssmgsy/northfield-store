'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import Qty from './Qty'
import Thumb from './Thumb'
import { useCart } from './CartProvider'
import { STORE, money } from '@/lib/data'
import { btn, h2 } from '@/lib/ui'

export default function CartDrawer() {
  const { open, setOpen, lines, subtotal, shipping, setQty } = useCart()
  const closeRef = useRef<HTMLButtonElement>(null)
  const close = () => setOpen(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open, setOpen])

  const left = Math.max(0, STORE.freeShippingAt - subtotal)
  const pct = Math.min(100, (subtotal / STORE.freeShippingAt) * 100)

  return (
    <>
      <div className={`fixed inset-0 z-30 bg-ink/45 transition-all duration-300 ${open ? 'visible opacity-100' : 'invisible opacity-0'}`} onClick={close} />
      <aside className={`fixed inset-y-0 right-0 z-40 flex w-[min(430px,100%)] flex-col bg-white shadow-xl transition-all duration-300 ${open ? 'visible translate-x-0' : 'invisible translate-x-full'}`} role="dialog" aria-modal="true" aria-label="Shopping cart">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className={`${h2} !mb-0`}>Your cart</h2>
          <button ref={closeRef} className="text-muted underline" onClick={close}>Close</button>
        </div>
        {lines.length === 0 ? (
          <div className="grid justify-items-center gap-4 px-4 py-12 text-muted">
            <p>Your cart is empty.</p>
            <Link className={btn} href="/" onClick={close}>Start shopping</Link>
          </div>
        ) : (
          <>
            <div className="px-5 pt-4 text-sm">
              <p className="mb-2">{left > 0 ? <>Add <b>{money(left)}</b> more for free shipping</> : <b>You get free shipping</b>}</p>
              <div className="h-1.5 overflow-hidden rounded-full bg-soft">
                <span className="block h-full bg-accent transition-[width] duration-300" style={{ width: `${pct}%` }} />
              </div>
            </div>
            <ul className="flex-1 overflow-y-auto px-5">
              {lines.map((l) => (
                <li key={l.key} className="grid grid-cols-[72px_1fr_auto] items-start gap-3.5 border-b border-line py-4">
                  <Thumb product={l.product} color={l.color} />
                  <div>
                    <Link href={`/product/${l.id}`} onClick={close} className="font-semibold">{l.product.name}</Link>
                    <p className="mb-2 text-sm text-muted">{l.color}{l.size ? `, ${l.size}` : ''}</p>
                    <Qty value={l.qty} onChange={(q) => setQty(l.key, q)} label={`Quantity for ${l.product.name}`} />
                  </div>
                  <b>{money(l.product.price * l.qty)}</b>
                </li>
              ))}
            </ul>
            <div className="border-t border-line px-5 pb-6 pt-4">
              <div className="flex justify-between py-1"><span>Subtotal</span><b>{money(subtotal)}</b></div>
              <div className="flex justify-between py-1 text-sm text-muted"><span>Shipping</span><span>{shipping === 0 ? 'Free' : money(shipping)}</span></div>
              <Link className={`${btn} mt-3.5 !block`} href="/checkout" onClick={close}>Checkout</Link>
            </div>
          </>
        )}
      </aside>
    </>
  )
}
