import type { ReactNode } from 'react'
import Art from './Art'
import type { Product } from '@/lib/data'

export default function Thumb({ product, color, children }: { product: Product; color: string; children?: ReactNode }) {
  return (
    <div className="relative grid aspect-square w-[72px] place-items-center rounded-xl p-2" style={{ background: product.bg }}>
      <Art kind={product.kind} color={product.colors.find((x) => x.name === color)?.hex} />
      {children}
    </div>
  )
}
