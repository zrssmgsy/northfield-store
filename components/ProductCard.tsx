'use client'

import Link from 'next/link'
import Art from './Art'
import { useCart } from './CartProvider'
import { money, type Product } from '@/lib/data'

export default function ProductCard({ p }: { p: Product }) {
  const { add, setOpen } = useCart()
  const quickAdd = () => {
    add({ id: p.id, color: p.colors[0].name, size: p.sizes ? 'M' : null, qty: 1 })
    setOpen(true)
  }
  return (
    <li className="group">
      <div className="relative overflow-hidden rounded-2xl">
        <Link href={`/product/${p.id}`} tabIndex={-1} aria-hidden="true">
          <div className="grid aspect-square place-items-center p-[12%] transition-transform duration-300 group-hover:scale-105" style={{ background: p.bg }}>
            {p.image ? <img src={p.image} alt="" loading="lazy" className="h-full w-full object-cover" /> : <Art kind={p.kind} color={p.colors[0].hex} />}
          </div>
        </Link>
        <button className="absolute inset-x-3 bottom-3 rounded-full bg-white py-2.5 font-semibold shadow-lg transition-all focus-visible:translate-y-0 focus-visible:opacity-100 [@media(hover:hover)]:translate-y-2 [@media(hover:hover)]:opacity-0 group-hover:!translate-y-0 group-hover:!opacity-100 focus-visible:!translate-y-0 focus-visible:!opacity-100" onClick={quickAdd} aria-label={`Quick add ${p.name} to cart`}>Add to cart</button>
      </div>
      <Link className="mt-3 flex justify-between gap-2 font-medium" href={`/product/${p.id}`}>
        <span>{p.name}</span>
        <span className="text-muted">{money(p.price)}</span>
      </Link>
      <div className="mt-1 flex gap-1.5" aria-label={`${p.colors.length} colors`}>
        {p.colors.map((c) => <i key={c.name} className="size-3 rounded-full border border-black/15" style={{ background: c.hex }} />)}
      </div>
    </li>
  )
}
