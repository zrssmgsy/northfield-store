'use client'

import Link from 'next/link'
import { useState } from 'react'
import Art from '@/components/Art'
import Qty from '@/components/Qty'
import ProductCard from '@/components/ProductCard'
import { useCart } from '@/components/CartProvider'
import { PRODUCTS, money, type Product } from '@/lib/data'
import { btn, chip, grid, h1, h2, wrap } from '@/lib/ui'

export default function ProductView({ p }: { p: Product }) {
  const { add, setOpen } = useCart()
  const [color, setColor] = useState(p.colors[0].name)
  const [size, setSize] = useState<string | null>(p.sizes ? 'M' : null)
  const [qty, setQty] = useState(1)

  const hex = (p.colors.find((c) => c.name === color) || p.colors[0]).hex
  const related = PRODUCTS.filter((x) => x.id !== p.id).sort((a, b) => Number(b.cat === p.cat) - Number(a.cat === p.cat)).slice(0, 4)
  const addToCart = () => { add({ id: p.id, color, size, qty }); setOpen(true) }

  return (
    <>
      <section className={`${wrap} grid gap-8 min-[900px]:grid-cols-[1.1fr_1fr] min-[900px]:items-start min-[900px]:gap-14`}>
        <div className="grid aspect-square place-items-center rounded-3xl p-[14%] transition-colors min-[900px]:sticky min-[900px]:top-24" style={{ background: p.bg }}>
          {p.image ? <img src={p.image} alt={p.name} className="h-full w-full object-cover" /> : <Art kind={p.kind} color={hex} />}
        </div>
        <div>
          <Link className="mb-4 inline-block text-sm text-muted hover:text-ink" href="/">&larr; All products</Link>
          <h1 className={h1}>{p.name}</h1>
          <p className="mb-4 text-2xl font-semibold">{money(p.price)}</p>
          <p className="max-w-[52ch] text-muted">{p.desc}</p>

          <fieldset className="my-6">
            <legend className="mb-2.5">Color: <b>{color}</b></legend>
            <div className="flex flex-wrap gap-2.5">
              {p.colors.map((c) => (
                <button key={c.name} className={`size-9 rounded-full border-2 border-white ring-ink ${c.name === color ? 'ring-2' : 'ring-1 ring-line'}`} style={{ background: c.hex }} aria-label={c.name} aria-pressed={c.name === color} onClick={() => setColor(c.name)} />
              ))}
            </div>
          </fieldset>

          {p.sizes && (
            <fieldset className="my-6">
              <legend className="mb-2.5">Size: <b>{size}</b></legend>
              <div className="flex flex-wrap gap-2.5">
                {p.sizes.map((s) => (
                  <button key={s} className={`min-w-12 rounded-xl px-3.5 py-2.5 font-medium ${chip(s === size)}`} aria-pressed={s === size} onClick={() => setSize(s)}>{s}</button>
                ))}
              </div>
            </fieldset>
          )}

          <div className="my-7 flex gap-3">
            <Qty value={qty} onChange={(n) => setQty(Math.max(1, n))} label="Quantity" />
            <button className={`${btn} flex-1`} onClick={addToCart}>Add to cart, {money(p.price * qty)}</button>
          </div>

          <ul className="border-t border-line pt-4 text-muted">
            {p.details.map((d) => <li key={d} className="relative py-1 pl-6 before:absolute before:left-0 before:font-bold before:text-accent before:content-['✓']">{d}</li>)}
          </ul>
        </div>
      </section>
      <section className={wrap}>
        <h2 className={h2}>You may also like</h2>
        <ul className={grid}>{related.map((r) => <ProductCard key={r.id} p={r} />)}</ul>
      </section>
    </>
  )
}
