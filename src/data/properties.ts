import { Property } from '@/types/property'

export const properties: Property[] = [
  // ── FOR RENT ──────────────────────────────────────────────────────────────
  {
    id: 'kurasini-warehouse-2500',
    title: 'Kurasini Warehouse 2,500 SQM',
    location: 'Kurasini, Dar es Salaam',
    area: 'dar-es-salaam',
    type: 'warehouse',
    listingType: 'rent',
    size: 2500,
    price: 5,
    currency: 'USD',
    priceUnit: 'per_sqm',
    description:
      'Large industrial warehouse ideally located in Kurasini, close to the Dar es Salaam port. Perfect for logistics, storage, and distribution operations. The facility offers excellent road access and ample yard space for container handling.',
    features: [
      'Close proximity to Dar es Salaam port',
      'High-clearance loading bays',
      'Ample yard space',
      'Security perimeter fencing',
      'Three-phase power supply',
      'VAT applicable',
    ],
    featured: true,
    vatIncluded: false,
    imageUrl:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80',
  },
  {
    id: 'kurasini-warehouse-1300',
    title: 'Kurasini Warehouse 1,300 SQM',
    location: 'Kurasini, Dar es Salaam',
    area: 'dar-es-salaam',
    type: 'warehouse',
    listingType: 'rent',
    size: 1300,
    price: 15000,
    currency: 'TZS',
    priceUnit: 'per_sqm',
    description:
      'Mid-size warehouse in the Kurasini industrial area, well-suited for manufacturing, storage, or distribution. Good road access with nearby port facilities. Priced competitively in Tanzanian Shillings.',
    features: [
      'Industrial zone location',
      'Loading dock access',
      'Concrete flooring',
      'Natural ventilation',
      'Security fencing',
      'Close to port infrastructure',
    ],
    featured: false,
    imageUrl:
      'https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&q=80',
  },
  {
    id: 'pugu-nyerere-warehouse-735',
    title: 'Pugu / Nyerere Road Warehouse 735 SQM',
    location: 'Pugu, Nyerere Road, Dar es Salaam',
    area: 'dar-es-salaam',
    type: 'warehouse',
    listingType: 'rent',
    size: 735,
    price: 6,
    currency: 'USD',
    priceUnit: 'per_sqm',
    description:
      'Modern warehouse situated along the busy Nyerere Road corridor, offering excellent highway access. Available from May. Features a clear-span interior with good ceiling height, ideal for light manufacturing or storage operations.',
    features: [
      'Nyerere Road highway access',
      'Clear-span interior',
      'Good ceiling height',
      'Electric roller doors',
      'VAT applicable',
      'Available from May',
    ],
    featured: false,
    vatIncluded: false,
    availableFrom: 'May 2025',
    imageUrl:
      'https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?w=800&q=80',
  },
  {
    id: 'nyerere-road-yard-1200',
    title: 'Nyerere Road Open Yard 1,200 SQM',
    location: 'Nyerere Road, Dar es Salaam',
    area: 'dar-es-salaam',
    type: 'yard',
    listingType: 'rent',
    size: 1200,
    price: 3,
    currency: 'USD',
    priceUnit: 'per_sqm',
    description:
      'Spacious open yard along Nyerere Road, ideal for container storage, equipment parking, or open-air industrial activities. Fully fenced with gated access and 24-hour security available.',
    features: [
      'Fully fenced perimeter',
      'Gated secure access',
      'Hardstanding surface',
      'Strategic Nyerere Road location',
      'Container-compatible layout',
      '24/7 security available',
    ],
    featured: false,
    imageUrl:
      'https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=800&q=80',
  },
  {
    id: 'mandela-road-warehouse-2500',
    title: 'Mandela Road Warehouse 2,500 SQM',
    location: 'Mandela Road, Dar es Salaam',
    area: 'dar-es-salaam',
    type: 'warehouse',
    listingType: 'rent',
    size: 2500,
    price: 5,
    currency: 'USD',
    priceUnit: 'per_sqm',
    description:
      'Premium industrial warehouse along the strategic Mandela Road corridor. Excellent access to the city, airport, and industrial zones. Suitable for large-scale storage, logistics, or manufacturing operations.',
    features: [
      'Mandela Road frontage',
      'Airport proximity',
      'High loading bays',
      'Large yard area',
      'Three-phase power',
      'Heavy vehicle access',
    ],
    featured: true,
    imageUrl:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
  },
  {
    id: 'mandela-road-warehouse-1500',
    title: 'Mandela Road Warehouse 1,500 SQM',
    location: 'Mandela Road, Dar es Salaam',
    area: 'dar-es-salaam',
    type: 'warehouse',
    listingType: 'rent',
    size: 1500,
    price: 5,
    currency: 'USD',
    priceUnit: 'per_sqm',
    description:
      'Well-maintained warehouse on Mandela Road suitable for mid-scale industrial operations. Features modern facilities with excellent connectivity to Dar es Salaam\'s main arteries.',
    features: [
      'Mandela Road location',
      'Modern facilities',
      'Loading dock',
      'Office space included',
      'Secure perimeter',
      'Good natural lighting',
    ],
    featured: false,
    imageUrl:
      'https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=800&q=80',
  },
  {
    id: 'airport-commercial-compound',
    title: 'Airport Commercial Compound (Office + Apt + Yard)',
    location: 'Airport Road, Dar es Salaam',
    area: 'dar-es-salaam',
    type: 'commercial',
    listingType: 'rent',
    size: 0,
    price: 12000,
    currency: 'USD',
    priceUnit: 'per_month',
    description:
      'Mixed-use commercial compound near Julius Nyerere International Airport. Includes office space, a residential apartment, and a large open yard. Good fit for companies wanting everything on one site close to the airport.',
    features: [
      'Office block included',
      'Residential apartment on-site',
      'Large open yard',
      'Airport proximity',
      'Perimeter security',
      'Generator backup',
    ],
    featured: true,
    imageUrl:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
  },
  {
    id: 'mandela-main-warehouse-1300-acre',
    title: 'Mandela Main Road Warehouse 1,300 SQM + 1 Acre Yard',
    location: 'Mandela Road, Dar es Salaam',
    area: 'dar-es-salaam',
    type: 'warehouse',
    listingType: 'rent',
    size: 1300,
    price: 14000,
    currency: 'USD',
    priceUnit: 'per_month',
    description:
      'Warehouse and yard combination on Mandela Main Road. The 1,300 SQM covered warehouse comes with a full 1-acre open yard, making it a practical choice for container depots, logistics operators, or any business that needs serious outdoor space.',
    features: [
      '1,300 SQM covered warehouse',
      '1-acre open yard',
      'Mandela Road frontage',
      'Heavy vehicle access',
      'Security fencing & lighting',
      'Ideal for container depot',
    ],
    featured: true,
    imageUrl:
      'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=800&q=80',
  },
  {
    id: 'sokota-warehouse-1100',
    title: 'Sokota Warehouse 1,100 SQM (Ground + Mezzanine)',
    location: 'Sokota, Dar es Salaam',
    area: 'dar-es-salaam',
    type: 'warehouse',
    listingType: 'rent',
    size: 1100,
    price: 6200,
    currency: 'USD',
    priceUnit: 'per_month',
    description:
      'Versatile two-level warehouse in Sokota featuring a ground floor and mezzanine level, maximising usable floor area. Well-suited for high-density storage, e-commerce fulfilment, or light manufacturing operations.',
    features: [
      'Ground floor + mezzanine',
      'Maximum storage density',
      'Clear-span design',
      'Loading dock',
      'Security alarm system',
      'Good natural lighting',
    ],
    featured: false,
    imageUrl:
      'https://images.unsplash.com/photo-1562159278-1253a58da141?w=800&q=80',
  },
  {
    id: 'oyster-bay-villa-compound',
    title: 'Oyster Bay 8-Villa Compound, 4BR Each',
    location: 'Oyster Bay, Dar es Salaam',
    area: 'dar-es-salaam',
    type: 'residential',
    listingType: 'rent',
    size: 0,
    price: 3500,
    currency: 'USD',
    priceUnit: 'per_month',
    description:
      'Prestigious gated compound in the upscale Oyster Bay neighbourhood. Eight individual 4-bedroom villas available, each with private garden. Ideal for diplomatic missions, corporate housing, or high-end residential leasing. Available per unit.',
    features: [
      '4 bedrooms per villa',
      'Private garden each unit',
      'Gated compound security',
      'Oyster Bay beachside area',
      'Swimming pool (communal)',
      'Generator and borehole',
    ],
    featured: true,
    unitsAvailable: 8,
    imageUrl:
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
  },

  // ── FOR SALE ──────────────────────────────────────────────────────────────
  {
    id: 'brand-new-warehouse-200',
    title: 'Brand New Warehouse 200 SQM (4 Units)',
    location: 'Dar es Salaam',
    area: 'dar-es-salaam',
    type: 'warehouse',
    listingType: 'sale',
    size: 200,
    price: 250000,
    currency: 'USD',
    priceUnit: 'total',
    description:
      'Newly constructed industrial warehouse units for sale. Four units of 200 SQM each, built to modern standards with quality finishes. Ideal for investors or owner-occupiers seeking freehold industrial property in Dar es Salaam.',
    features: [
      '4 units of 200 SQM each',
      'Brand new construction',
      'Modern industrial finishes',
      'Individual title deeds available',
      'Loading dock per unit',
      'Investment opportunity',
    ],
    featured: true,
    unitsAvailable: 4,
    imageUrl:
      'https://images.unsplash.com/photo-1590247813693-5541d1c609fd?w=800&q=80',
  },
  {
    id: 'pugu-nyerere-plot-11000',
    title: 'Pugu / Nyerere Road Plot 11,000 SQM',
    location: 'Pugu, Nyerere Road, Dar es Salaam',
    area: 'dar-es-salaam',
    type: 'land',
    listingType: 'sale',
    size: 11000,
    price: 8000000,
    currency: 'USD',
    priceUnit: 'total',
    description:
      'Commercial and industrial land along Nyerere Road, the main road connecting Dar es Salaam to the airport. The plot is 11,000 SQM with good visibility and direct highway access. Large plots like this don\'t come up often.',
    features: [
      '11,000 SQM plot',
      'Nyerere Road frontage',
      'Airport road corridor',
      'Full title deed',
      'Zoned commercial/industrial',
      'Immediate development potential',
    ],
    featured: true,
    imageUrl:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80',
  },
  {
    id: 'kinyerezi-12-acres',
    title: 'Kinyerezi 12 Acre Plot (Near Airport / TANESCO)',
    location: 'Kinyerezi, Dar es Salaam',
    area: 'dar-es-salaam',
    type: 'land',
    listingType: 'sale',
    size: 48562,
    price: 6000000,
    currency: 'USD',
    priceUnit: 'total',
    description:
      'Substantial 12-acre industrial/commercial land in Kinyerezi, strategically located near Julius Nyerere International Airport and the TANESCO headquarters. Excellent for large-scale industrial development, logistics parks, or mixed commercial projects.',
    features: [
      '12 acres (approx 48,562 SQM)',
      'Near airport & TANESCO',
      'Industrial zoning',
      'Utility infrastructure nearby',
      'Full title deed',
      'Strategic location',
    ],
    featured: true,
    imageUrl:
      'https://images.unsplash.com/photo-1464082354059-27db6ce50048?w=800&q=80',
  },
  {
    id: 'kurasini-icd-plot-3-5-acres',
    title: 'Kurasini ICD Plot 3.5 Acres (Near Port)',
    location: 'Kurasini, Dar es Salaam',
    area: 'dar-es-salaam',
    type: 'land',
    listingType: 'sale',
    size: 14164,
    price: 5500000,
    currency: 'USD',
    priceUnit: 'total',
    description:
      'Prime 3.5-acre plot adjacent to the Kurasini Inland Container Depot (ICD), metres from the Port of Dar es Salaam. This is a rare opportunity to acquire port-adjacent land ideal for bonded warehousing, freight forwarding, or logistics operations.',
    features: [
      '3.5 acres (approx 14,164 SQM)',
      'Adjacent to Kurasini ICD',
      'Metres from Dar port',
      'Port/logistics zoning',
      'Full title deed',
      'Major investment opportunity',
    ],
    featured: true,
    imageUrl:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
  },
  {
    id: 'mandela-industrial-land-17465',
    title: 'Mandela Road Industrial Land 17,465 SQM',
    location: 'Mandela Road, Dar es Salaam',
    area: 'dar-es-salaam',
    type: 'land',
    listingType: 'sale',
    size: 17465,
    price: 3500000,
    currency: 'USD',
    priceUnit: 'total',
    description:
      'Over 17,000 SQM of freehold industrial land on Mandela Road, one of Dar es Salaam\'s busiest commercial corridors. Full title deed. Well suited for industrial parks, logistics facilities, or large commercial development.',
    features: [
      '17,465 SQM total area',
      'Mandela Road frontage',
      'Industrial/commercial zoning',
      'Full title deed',
      'Utility connections available',
      'Excellent road access',
    ],
    featured: false,
    imageUrl:
      'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
  },
  {
    id: 'zanzibar-beach-cliff-3-5-acres',
    title: 'Zanzibar Beach Cliff 3.5 Acres (Nungwi-Kidoti)',
    location: 'Nungwi-Kidoti, Zanzibar',
    area: 'zanzibar',
    type: 'land',
    listingType: 'sale',
    size: 14164,
    price: 500000,
    currency: 'USD',
    priceUnit: 'total',
    description:
      'Stunning clifftop beach land in the coveted Nungwi-Kidoti area of northern Zanzibar. 3.5 acres of pristine oceanfront property with dramatic ocean views. Perfect for boutique resort development, luxury villas, or premium hospitality investment.',
    features: [
      '3.5 acres oceanfront',
      'Dramatic cliff position',
      'Nungwi area (top tourist zone)',
      'Ocean views on multiple sides',
      'Resort development potential',
      'Title deed available',
    ],
    featured: true,
    imageUrl:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
  },
  {
    id: 'zanzibar-beach-cliff-80-acres',
    title: 'Zanzibar Beach Cliff 80 Acres',
    location: 'Nungwi-Kidoti, Zanzibar',
    area: 'zanzibar',
    type: 'land',
    listingType: 'sale',
    size: 323749,
    price: 3000000,
    currency: 'USD',
    priceUnit: 'total',
    description:
      '80 acres of oceanfront cliff land in Zanzibar, spanning an entire coastal headland. A rare opportunity at this scale. Well suited for a resort, eco-tourism project, or luxury retreat.',
    features: [
      '80 acres of oceanfront land',
      'Entire coastal headland',
      'Panoramic Indian Ocean views',
      'Master resort development scale',
      'Eco-tourism potential',
      'Title deed',
    ],
    featured: true,
    imageUrl:
      'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=800&q=80',
  },
  {
    id: 'zanzibar-kidoti-retirement-estate',
    title: 'Zanzibar Kidoti Ocean Retirement Estate 31,000 m²',
    location: 'Kidoti, Zanzibar',
    area: 'zanzibar',
    type: 'residential',
    listingType: 'sale',
    size: 31000,
    price: 2800000,
    currency: 'USD',
    priceUnit: 'total',
    description:
      'A rare 31,000 m² ocean-facing estate in the serene Kidoti area of Zanzibar. Designed as a premium retirement and wellness community with stunning Indian Ocean vistas. An unparalleled opportunity for residential or mixed resort development in paradise.',
    features: [
      '31,000 m² total area',
      'Ocean-facing position',
      'Retirement/wellness concept',
      'Kidoti serene location',
      'Premium residential zoning',
      'Title deed available',
    ],
    featured: true,
    imageUrl:
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80',
  },
]

export function getPropertyById(id: string): Property | undefined {
  return properties.find((p) => p.id === id)
}

export function getFeaturedProperties(): Property[] {
  return properties.filter((p) => p.featured)
}

export function getPropertiesByType(type: Property['type']): Property[] {
  return properties.filter((p) => p.type === type)
}

export function getPropertiesByArea(area: Property['area']): Property[] {
  return properties.filter((p) => p.area === area)
}
