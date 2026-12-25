// Payment layer. Card details are never typed into this app: Stripe, PayPal and
// GCash all take the customer to their own secure page (hosted checkout).
//
// Demo mode (no NEXT_PUBLIC_API_URL): payment is simulated so you can test the full flow.
// Live mode: POST the order to your backend, which creates the hosted checkout
// session with the provider and returns { redirectUrl }. See README.
const API = process.env.NEXT_PUBLIC_API_URL
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

export type Method = 'stripe' | 'paypal' | 'gcash'
export type Order = {
  customer: { email: string; name: string }
  shippingAddress: { line1: string; city: string; postalCode: string; country: string }
  items: { id: string; name: string; color: string; size: string | null; quantity: number; unitAmount: number }[]
  shippingAmount: number; totalAmount: number; currency: 'usd'
}
type PayResult = { status: string; id?: string; redirectUrl?: string }

export const METHODS: { id: Method; label: string; hint: string }[] = [
  { id: 'stripe', label: 'Card', hint: 'Visa, Mastercard, and more via Stripe' },
  { id: 'paypal', label: 'PayPal', hint: 'Pay with your PayPal balance or card' },
  { id: 'gcash', label: 'GCash', hint: 'Pay with the GCash app' },
]

export async function pay(method: Method, order: Order): Promise<PayResult> {
  if (!API) {
    await wait(1200)
    return { status: 'paid', id: `NF-${Date.now().toString(36).toUpperCase()}` }
  }
  const res = await fetch(`${API}/api/checkout/${method}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(order),
  })
  if (!res.ok) throw new Error('We could not start the payment. Please try again.')
  const data = await res.json()
  if (data.redirectUrl) {
    window.location.href = data.redirectUrl
    return { status: 'redirect' }
  }
  return data
}
