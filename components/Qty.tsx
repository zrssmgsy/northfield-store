type Props = { value: number; onChange: (value: number) => void; label: string }

const step = 'size-[38px] rounded-full text-lg enabled:hover:bg-soft disabled:cursor-not-allowed disabled:opacity-35'

export default function Qty({ value, onChange, label }: Props) {
  return (
    <div className="inline-flex items-center rounded-full border border-line" role="group" aria-label={label}>
      <button type="button" className={step} onClick={() => onChange(value - 1)} aria-label="Decrease quantity">&minus;</button>
      <output className="min-w-7 text-center font-semibold" aria-live="polite">{value}</output>
      <button type="button" className={step} onClick={() => onChange(Math.min(10, value + 1))} disabled={value >= 10} aria-label="Increase quantity">+</button>
    </div>
  )
}
