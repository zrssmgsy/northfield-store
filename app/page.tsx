'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import Art from '@/components/Art'
import ProductCard from '@/components/ProductCard'
import { PRODUCTS, CATEGORIES, STORE, money } from '@/lib/data'
import { btn, chip, control, grid, h1, wrap } from '@/lib/ui'

const MOSAIC = ['tote', 'mug', 'hoodie', 'bottle'].map((k) => PRODUCTS.find((p) => p.kind === k)!)
const SORTS = { featured: 'Featured', low: 'Price: low to high', high: 'Price: high to low', name: 'Name' }

export default function Home() {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('All')
  const [sort, setSort] = useState('featured')

  const items = useMemo(() => {
    const list = PRODUCTS.filter((p) => (cat === 'All' || p.cat === cat) && p.name.toLowerCase().includes(q.trim().toLowerCase()))
    if (sort === 'low') list.sort((a, b) => a.price - b.price)
    if (sort === 'high') list.sort((a, b) => b.price - a.price)
    if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name))
    return list
  }, [q, cat, sort])

  return (
    <>
      <section className="mx-auto grid max-w-[1180px] items-center gap-10 px-[clamp(1rem,4vw,2rem)] py-[clamp(2rem,6vw,4.5rem)] min-[900px]:grid-cols-2">
        <div>
          <h1 className={h1}>Everyday goods, made to last.</h1>
          <p className="mb-4 max-w-[46ch] text-lg text-muted">Bags, apparel, and home pieces in honest materials. Simple to use, built to stay in rotation for years.</p>
          <div className="flex flex-wrap gap-3">
            <a className={btn} href="#shop">Shop all</a>
            <Link className="rounded-full border border-line px-6 py-3.5 text-center font-semibold hover:border-ink" href={`/product/${PRODUCTS[0].id}`}>Best seller: {PRODUCTS[0].name}</Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4" aria-hidden="true">
          {MOSAIC.map((p) => (
            <div key={p.id} className="grid aspect-square place-items-center rounded-3xl p-[10%] even:translate-y-6" style={{ background: p.bg }}><Art kind={p.kind} color={p.colors[0].hex} /></div>
          ))}
        </div>
      </section>

      <section className={wrap} id="shop">
        <div className="mb-7 flex flex-wrap justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {CATEGORIES.map((c) => (
              <button key={c} className={`rounded-full px-4 py-2 font-medium ${chip(c === cat)}`} aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <input type="search" className={`${control} w-52`} placeholder="Search products" aria-label="Search products" value={q} onChange={(e) => setQ(e.target.value)} />
            <select className={control} aria-label="Sort products" value={sort} onChange={(e) => setSort(e.target.value)}>
              {Object.entries(SORTS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </div>
        </div>
        {items.length ? (
          <ul className={grid}>{items.map((p) => <ProductCard key={p.id} p={p} />)}</ul>
        ) : (
          <div className="grid justify-items-center gap-4 px-4 py-12 text-muted">
            <p>No products match your search.</p>
            <button className={btn} onClick={() => { setQ(''); setCat('All') }}>Clear filters</button>
          </div>
        )}
      </section>

      <section className="mx-auto mt-8 grid max-w-[1180px] gap-6 border-t border-line px-[clamp(1rem,4vw,2rem)] py-10 text-muted min-[700px]:grid-cols-3 [&_b]:text-ink">
        <div><b>Free shipping</b><p>On orders over {money(STORE.freeShippingAt)}.</p></div>
        <div><b>Easy returns</b><p>Not right? Send it back within 30 days.</p></div>
        <div><b>Secure payment</b><p>Pay with Stripe, PayPal, or GCash.</p></div>
      </section>
    </>
  )
}
