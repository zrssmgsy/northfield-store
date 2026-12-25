import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ProductView from './ProductView'
import { PRODUCTS } from '@/lib/data'

type Props = { params: Promise<{ id: string }> }

export const dynamicParams = false
export const generateStaticParams = () => PRODUCTS.map(({ id }) => ({ id }))

const find = async (params: Props['params']) => {
  const { id } = await params
  return PRODUCTS.find((p) => p.id === id)
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: (await find(params))?.name }
}

export default async function Page({ params }: Props) {
  const p = await find(params)
  if (!p) notFound()
  return <ProductView key={p.id} p={p} />
}
