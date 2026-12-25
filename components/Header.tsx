'use client'

import Link from 'next/link'
import { useCart } from './CartProvider'
import { STORE, money } from '@/lib/data'

export default function Header() {
  const { count, setOpen } = useCart()
  return (
    <>
      <div className="bg-ink px-4 py-2 text-center text-sm text-white">Free shipping on orders over {money(STORE.freeShippingAt)}</div>
      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-line bg-white/90 px-[clamp(1rem,4vw,2.5rem)] py-3.5 backdrop-blur-md">
        <Link href="/" className="font-head text-2xl font-bold tracking-tight">{STORE.name}</Link>
        <nav className="flex items-center gap-6 font-medium" aria-label="Main">
          <Link href="/">Shop</Link>
          <button className="relative grid size-[42px] place-items-center rounded-full border border-line hover:border-ink" onClick={() => setOpen(true)} aria-label={`Open cart, ${count} items`}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 8h14l-1 12H6z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>
            {count > 0 && <span className="absolute -right-1 -top-1 h-5 min-w-5 rounded-full bg-accent px-1 text-xs font-semibold leading-5 text-white">{count}</span>}
          </button>
        </nav>
      </header>
    </>
  )
}
