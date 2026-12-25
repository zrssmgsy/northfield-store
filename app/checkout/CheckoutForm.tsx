'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, type ChangeEvent, type FormEvent, type InputHTMLAttributes } from 'react'
import Thumb from '@/components/Thumb'
import { useCart } from '@/components/CartProvider'
import { METHODS, pay, type Method, type Order } from '@/lib/payments'
import { money } from '@/lib/data'
import { btn, control, h1, h2, wrap } from '@/lib/ui'

const EMPTY = { email: '', name: '', address: '', city: '', postal: '', country: 'United States' }

type Values = typeof EMPTY
type Field = keyof Values
type Errors = Partial<Record<Field, string>>
type Change = (k: Field) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void
type InputProps = InputHTMLAttributes<HTMLInputElement> & { id: Field; label: string; v: Values; set: Change; errors: Errors }

function validate(v: Values) {
  const e: Errors = {}
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'Enter a valid email address.'
  if (!v.name.trim()) e.name = 'Enter your full name.'
  if (!v.address.trim()) e.address = 'Enter your street address.'
  if (!v.city.trim()) e.city = 'Enter your city.'
  if (!v.postal.trim()) e.postal = 'Enter your postal code.'
  return e
}

function Input({ id, label, v, set, errors, ...rest }: InputProps) {
  return (
    <div className="mb-3.5 flex flex-col gap-1">
      <label className="text-sm font-medium" htmlFor={id}>{label}</label>
      <input id={id} className={`${control} aria-invalid:border-red-500`} value={v[id]} onChange={set(id)} aria-invalid={!!errors[id]} {...rest} />
      {errors[id] && <p className="text-sm text-red-700" role="alert">{errors[id]}</p>}
    </div>
  )
}

export default function CheckoutForm() {
  const { ready, lines, subtotal, shipping, total, clear } = useCart()
  const router = useRouter()
  const [v, setV] = useState(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [method, setMethod] = useState<Method>('stripe')
  const [busy, setBusy] = useState(false)
  const [fail, setFail] = useState('')

  const set: Change = (k) => (e) => setV({ ...v, [k]: e.target.value })

  if (!ready) return null

  if (lines.length === 0) {
    return <section className="mx-auto max-w-[640px] px-4 py-16"><h1 className={h1}>Checkout</h1><p className="mb-4">Your cart is empty.</p><Link className={btn} href="/">Continue shopping</Link></section>
  }

  async function submit(e: FormEvent) {
    e.preventDefault()
    const found = validate(v)
    setErrors(found)
    setFail('')
    if (Object.keys(found).length) return
    setBusy(true)
    const order: Order = {
      customer: { email: v.email, name: v.name },
      shippingAddress: { line1: v.address, city: v.city, postalCode: v.postal, country: v.country },
      items: lines.map((l) => ({ id: l.id, name: l.product.name, color: l.color, size: l.size, quantity: l.qty, unitAmount: Math.round(l.product.price * 100) })),
      shippingAmount: Math.round(shipping * 100),
      totalAmount: Math.round(total * 100),
      currency: 'usd',
    }
    try {
      const res = await pay(method, order)
      try { sessionStorage.setItem('nf-order', JSON.stringify({ id: res.id, email: v.email, total, method })) } catch { /* ignore */ }
      if (res.status === 'paid') { clear(); router.push('/success') }
    } catch (err) {
      setFail(err instanceof Error ? err.message : 'We could not start the payment. Please try again.')
      setBusy(false)
    }
  }

  return (
    <section className={`${wrap} grid gap-10 min-[900px]:grid-cols-[1.25fr_1fr] min-[900px]:items-start`}>
      <form onSubmit={submit} noValidate>
        <h1 className={h1}>Checkout</h1>
        <h2 className={`${h2} mt-7`}>Contact</h2>
        <Input id="email" label="Email" type="email" autoComplete="email" v={v} set={set} errors={errors} />
        <h2 className={`${h2} mt-7`}>Shipping address</h2>
        <Input id="name" label="Full name" autoComplete="name" v={v} set={set} errors={errors} />
        <Input id="address" label="Street address" autoComplete="street-address" v={v} set={set} errors={errors} />
        <div className="grid grid-cols-2 gap-3.5">
          <Input id="city" label="City" autoComplete="address-level2" v={v} set={set} errors={errors} />
          <Input id="postal" label="Postal code" autoComplete="postal-code" v={v} set={set} errors={errors} />
        </div>
        <div className="mb-3.5 flex flex-col gap-1">
          <label className="text-sm font-medium" htmlFor="country">Country</label>
          <select id="country" className={control} value={v.country} onChange={set('country')}>
            {['United States', 'Canada', 'United Kingdom', 'Australia', 'Philippines'].map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>

        <h2 className={`${h2} mt-7`}>Payment</h2>
        <div className="mb-4 grid gap-2.5" role="radiogroup" aria-label="Payment method">
          {METHODS.map((m) => (
            <label key={m.id} className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3.5 ${m.id === method ? 'border-accent bg-teal-50 ring-1 ring-accent' : 'border-line'}`}>
              <input type="radio" className="accent-accent" name="method" value={m.id} checked={m.id === method} onChange={() => setMethod(m.id)} />
              <span className="flex flex-col"><b>{m.label}</b><small className="text-muted">{m.hint}</small></span>
            </label>
          ))}
        </div>
        <p className="mb-3 text-sm text-muted">You will enter your payment details on a secure page from the provider. We never see or store them.</p>
        {fail && <p className="mb-2 text-sm text-red-700" role="alert">{fail}</p>}
        <button className={`${btn} w-full`} type="submit" disabled={busy}>{busy ? 'Processing payment...' : `Pay ${money(total)}`}</button>
      </form>

      <aside className="rounded-2xl border border-line bg-soft p-6 min-[900px]:sticky min-[900px]:top-24" aria-label="Order summary">
        <h2 className={h2}>Order summary</h2>
        <ul className="mb-3">
          {lines.map((l) => (
            <li key={l.key} className="grid grid-cols-[72px_1fr_auto] gap-3.5 border-b border-line py-4">
              <Thumb product={l.product} color={l.color}>
                <span className="absolute -right-1.5 -top-1.5 h-5 min-w-5 rounded-full bg-ink text-center text-xs leading-5 text-white">{l.qty}</span>
              </Thumb>
              <div><b>{l.product.name}</b><p className="text-sm text-muted">{l.color}{l.size ? `, ${l.size}` : ''}</p></div>
              <b>{money(l.product.price * l.qty)}</b>
            </li>
          ))}
        </ul>
        <div className="flex justify-between py-1"><span>Subtotal</span><span>{money(subtotal)}</span></div>
        <div className="flex justify-between py-1"><span>Shipping</span><span>{shipping === 0 ? 'Free' : money(shipping)}</span></div>
        <div className="mt-2 flex justify-between border-t border-line pt-3 text-lg"><span>Total</span><b>{money(total)}</b></div>
      </aside>
    </section>
  )
}
