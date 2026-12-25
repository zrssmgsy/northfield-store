import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Fraunces, Inter } from 'next/font/google'
import Header from '@/components/Header'
import CartDrawer from '@/components/CartDrawer'
import { CartProvider } from '@/components/CartProvider'
import { STORE } from '@/lib/data'
import './globals.css'

const fraunces = Fraunces({ subsets: ['latin'], axes: ['opsz'], variable: '--font-fraunces' })
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: { default: 'Northfield | Everyday goods', template: `%s | ${STORE.name}` },
  description: 'Northfield: everyday bags, apparel, and home goods made to last.',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`} data-scroll-behavior="smooth">
      <body className="bg-white font-sans antialiased">
        <CartProvider>
          <Header />
          <main>{children}</main>
          <footer className="border-t border-line px-4 py-7 text-center text-sm text-muted">
            &copy; {new Date().getFullYear()} {STORE.name}. Demo store.
          </footer>
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  )
}
