'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { SlidersHorizontal, X } from 'lucide-react'
import PropertyCard from '@/components/ui/PropertyCard'
import { properties } from '@/data/properties'
import { Property } from '@/types/property'

const PRICE_RANGES = [
  { label: 'Any Price', min: 0, max: Infinity },
  { label: 'Under $500K', min: 0, max: 500000 },
  { label: '$500K to $2M', min: 500000, max: 2000000 },
  { label: '$2M to $5M', min: 2000000, max: 5000000 },
  { label: 'Over $5M', min: 5000000, max: Infinity },
]

function PropertiesContent() {
  const searchParams = useSearchParams()
  const router = useRouter()

  const [listingType, setListingType] = useState(searchParams.get('listingType') ?? '')
  const [type, setType] = useState(searchParams.get('type') ?? '')
  const [area, setArea] = useState(searchParams.get('area') ?? '')
  const [priceRange, setPriceRange] = useState(0)

  // Sync URL params on change
  useEffect(() => {
    const params = new URLSearchParams()
    if (listingType) params.set('listingType', listingType)
    if (type) params.set('type', type)
    if (area) params.set('area', area)
    router.replace(`/properties?${params.toString()}`, { scroll: false })
  }, [listingType, type, area, router])

  // Filter
  const filtered = properties.filter((p: Property) => {
    if (listingType && p.listingType !== listingType) return false
    if (type && p.type !== type) return false
    if (area && p.area !== area) return false
    const range = PRICE_RANGES[priceRange]
    if (p.currency === 'USD' && p.priceUnit === 'total') {
      if (p.price < range.min || p.price > range.max) return false
    }
    return true
  })

  const hasFilters = listingType || type || area || priceRange > 0

  function clearFilters() {
    setListingType('')
    setType('')
    setArea('')
    setPriceRange(0)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <div className="bg-navy py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-black text-white mb-2">
            All Properties
          </h1>
          <p className="text-gray-300">
            Showing {filtered.length} of {properties.length} listings in Dar es Salaam &
            Zanzibar
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Filter Bar */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-5 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <SlidersHorizontal size={18} className="text-gold" />
            <span className="font-semibold text-navy text-sm">Filter Properties</span>
            {hasFilters && (
              <button
                onClick={clearFilters}
                className="ml-auto flex items-center gap-1 text-xs text-text-muted hover:text-red-500 transition-colors"
              >
                <X size={14} />
                Clear filters
              </button>
            )}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <select
              value={listingType}
              onChange={(e) => setListingType(e.target.value)}
              className="filter-select"
            >
              <option value="">All Listings</option>
              <option value="rent">For Rent</option>
              <option value="sale">For Sale</option>
            </select>

            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="filter-select"
            >
              <option value="">All Types</option>
              <option value="warehouse">Warehouse</option>
              <option value="land">Land & Plots</option>
              <option value="commercial">Commercial</option>
              <option value="residential">Residential</option>
              <option value="yard">Open Yard</option>
            </select>

            <select
              value={area}
              onChange={(e) => setArea(e.target.value)}
              className="filter-select"
            >
              <option value="">All Areas</option>
              <option value="dar-es-salaam">Dar es Salaam</option>
              <option value="zanzibar">Zanzibar</option>
            </select>

            <select
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="filter-select"
            >
              {PRICE_RANGES.map((r, i) => (
                <option key={r.label} value={i}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Active filters summary */}
        {hasFilters && (
          <div className="flex flex-wrap gap-2 mb-6">
            {listingType && (
              <span className="inline-flex items-center gap-1 bg-navy text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                {listingType === 'rent' ? 'For Rent' : 'For Sale'}
                <button onClick={() => setListingType('')}>
                  <X size={12} />
                </button>
              </span>
            )}
            {type && (
              <span className="inline-flex items-center gap-1 bg-navy text-white text-xs font-semibold px-3 py-1.5 rounded-full capitalize">
                {type}
                <button onClick={() => setType('')}>
                  <X size={12} />
                </button>
              </span>
            )}
            {area && (
              <span className="inline-flex items-center gap-1 bg-navy text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                {area === 'dar-es-salaam' ? 'Dar es Salaam' : 'Zanzibar'}
                <button onClick={() => setArea('')}>
                  <X size={12} />
                </button>
              </span>
            )}
            {priceRange > 0 && (
              <span className="inline-flex items-center gap-1 bg-navy text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                {PRICE_RANGES[priceRange].label}
                <button onClick={() => setPriceRange(0)}>
                  <X size={12} />
                </button>
              </span>
            )}
          </div>
        )}

        {/* Results */}
        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-5xl mb-4">🏗️</p>
            <h3 className="text-xl font-bold text-navy mb-2">No properties found</h3>
            <p className="text-text-muted mb-6">
              Try adjusting your filters to see more results.
            </p>
            <button
              onClick={clearFilters}
              className="btn-navy"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((property: Property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default function PropertiesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background flex items-center justify-center"><p className="text-text-muted">Loading properties...</p></div>}>
      <PropertiesContent />
    </Suspense>
  )
}
