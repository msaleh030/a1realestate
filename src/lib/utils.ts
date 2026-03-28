export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ')
}

export function formatPrice(
  price: number,
  currency: 'USD' | 'TZS',
  priceUnit: 'per_sqm' | 'per_month' | 'total'
): string {
  const formatted =
    currency === 'USD'
      ? `$${price.toLocaleString()}`
      : `TZS ${price.toLocaleString()}`

  const unit =
    priceUnit === 'per_sqm'
      ? '/SQM'
      : priceUnit === 'per_month'
      ? '/month'
      : ''

  return `${formatted}${unit}`
}

export function formatSize(size: number): string {
  if (size === 0) return 'See details'
  return `${size.toLocaleString()} SQM`
}

export function typeLabel(type: string): string {
  const labels: Record<string, string> = {
    warehouse: 'Warehouse',
    land: 'Land',
    residential: 'Residential',
    commercial: 'Commercial',
    yard: 'Open Yard',
  }
  return labels[type] ?? type
}
