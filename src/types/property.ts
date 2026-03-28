export interface Property {
  id: string
  title: string
  location: string
  area: 'dar-es-salaam' | 'zanzibar'
  type: 'warehouse' | 'land' | 'residential' | 'commercial' | 'yard'
  listingType: 'rent' | 'sale'
  size: number
  price: number
  currency: 'USD' | 'TZS'
  priceUnit: 'per_sqm' | 'per_month' | 'total'
  description: string
  features: string[]
  featured: boolean
  availableFrom?: string
  vatIncluded?: boolean
  unitsAvailable?: number
  imageUrl?: string
}

export type PropertyType = Property['type']
export type ListingType = Property['listingType']
export type AreaType = Property['area']
