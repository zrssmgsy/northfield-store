import type { Metadata } from 'next'
import SuccessView from './SuccessView'

export const metadata: Metadata = { title: 'Order confirmed' }

export default function Page() {
  return <SuccessView />
}
