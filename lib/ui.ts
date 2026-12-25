export const wrap = 'mx-auto max-w-[1180px] px-[clamp(1rem,4vw,2rem)] py-[clamp(1.5rem,4vw,3rem)]'
export const btn = 'inline-block rounded-full border border-accent bg-accent px-6 py-3.5 text-center font-semibold text-white no-underline transition-colors hover:bg-accent-dark disabled:cursor-wait disabled:opacity-60'
export const h1 = 'mb-2.5 font-head text-[clamp(2.2rem,5.5vw,3.8rem)] font-bold leading-[1.12] tracking-tight'
export const h2 = 'mb-2.5 font-head text-[clamp(1.3rem,3vw,1.7rem)] font-semibold leading-[1.12] tracking-tight'
export const grid = 'grid grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-x-5 gap-y-7'
export const chip = (on: boolean) => `border ${on ? 'border-ink bg-ink text-white' : 'border-line bg-white hover:border-ink'}`
export const control = 'rounded-xl border border-line bg-white px-3.5 py-2.5 focus:border-accent focus:outline-none focus:ring-3 focus:ring-accent/20'
