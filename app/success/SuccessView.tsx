'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useCart } from '@/components/CartProvider'
import { money } from '@/lib/data'
import { btn, h1 } from '@/lib/ui'

type Saved = { id?: string; email: string; total: number }

export default function SuccessView() {
  const { ready, clear } = useCart()
  const [order, setOrder] = useState<Saved | null>(null)

  useEffect(() => {
    try { setOrder(JSON.parse(sessionStorage.getItem('nf-order') || 'null')) } catch { /* ignore */ }
  }, [])
  // Wait until the saved cart has loaded, or it would come back after clearing.
  useEffect(() => { if (ready) clear() }, [ready]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section className="mx-auto max-w-[640px] px-4 py-16 text-center">
      <div className="mx-auto mb-5 grid size-16 place-items-center rounded-full bg-accent text-3xl text-white" aria-hidden="true">&#10003;</div>
      <h1 className={h1}>Thank you for your order</h1>
      <p className="mb-4">
        {order
          ? <>Order <b>{order.id || 'received'}</b> for {money(order.total)} is confirmed. A receipt is on its way to {order.email}.</>
          : 'Your payment was received. A receipt is on its way to your email.'}
      </p>
      <Link className={btn} href="/">Continue shopping</Link>
    </section>
  )
}
