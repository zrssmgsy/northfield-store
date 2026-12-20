export const peso = (n) =>
  new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(n || 0)

export const slug = (s = '') => s.toLowerCase().trim().replace(/\s+/g, '-')

export function filterProducts(products, { search = '', category = 'All', sort = 'featured' } = {}) {
  let list = products.filter(p =>
    (category === 'All' || p.category === category) &&
    `${p.name} ${p.category}`.toLowerCase().includes(search.toLowerCase().trim())
  )
  if (sort === 'price-low') list.sort((a, b) => a.price - b.price)
  if (sort === 'price-high') list.sort((a, b) => b.price - a.price)
  if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name))
  return list
}

export const cartTotal = (cart) => cart.reduce((sum, i) => sum + i.price * i.quantity, 0)
export const cartCount = (cart) => cart.reduce((sum, i) => sum + i.quantity, 0)