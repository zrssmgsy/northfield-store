# Northfield: e-commerce store (Next.js + TypeScript + Tailwind CSS)

Next.js App Router with static export. Requires Node 20.9 or newer.

## Run
    npm install
    npm run dev      # http://localhost:3000
    npm run build    # static site in out/

For a GitHub Pages project site, set `NEXT_PUBLIC_BASE_PATH=/northfield-store` in `.env.local` before `npm run deploy`.

## Features
Product catalog with search, category filter and sorting. Product pages with color, size and quantity. Persistent cart drawer with a free-shipping progress bar. Checkout with validation, Stripe / PayPal / GCash selection, and a success page.

## Payments
Card details are never typed into this app. Each provider uses its own hosted checkout page, which keeps you out of PCI scope.

- **Demo mode** (default, no `NEXT_PUBLIC_API_URL`): payment is simulated, so the whole flow works offline.
- **Live mode**: copy `.env.example` to `.env`, set `NEXT_PUBLIC_API_URL` (for example `http://localhost:4242`), and build a backend with one endpoint per provider: `POST /api/checkout/stripe`, `/paypal`, `/gcash`. Each receives the order from `app/checkout/CheckoutForm.tsx`, creates a hosted checkout session, and returns `{ "redirectUrl": "..." }`. Set the provider's success URL to `https://your-site/success/` and the cancel URL to `https://your-site/checkout/`.

**Important:** the backend must recompute prices from your own product data. Never trust `unitAmount` or `totalAmount` sent from the browser.

### Stripe example (Node + Express, `npm i express cors stripe`)
    import express from 'express'
    import cors from 'cors'
    import Stripe from 'stripe'

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)
    const app = express()
    app.use(cors(), express.json())

    app.post('/api/checkout/stripe', async (req, res) => {
      const { items, customer } = req.body // look up real prices by item.id here
      const session = await stripe.checkout.sessions.create({
        mode: 'payment',
        customer_email: customer.email,
        line_items: items.map((i) => ({
          quantity: i.quantity,
          price_data: { currency: 'usd', unit_amount: i.unitAmount, product_data: { name: i.name } },
        })),
        success_url: 'http://localhost:3000/success/',
        cancel_url: 'http://localhost:3000/checkout/',
      })
      res.json({ redirectUrl: session.url })
    })
    app.listen(4242)

PayPal uses its Orders API (create an order, return the approval link). GCash is normally accepted through a payment gateway that supports it (for example PayMongo or Xendit): create a payment with that provider and return its checkout URL.

## Customize
Store name, shipping rules, and products live in `lib/data.ts`. Colors and fonts are theme variables at the top of `app/globals.css`. For real photos, put images in `public/images/` and add `image: '/images/file.jpg'` to a product.
