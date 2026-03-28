import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import PropertyCard from '@/components/ui/PropertyCard'
import { getFeaturedProperties } from '@/data/properties'

export default function FeaturedProperties() {
  const featured = getFeaturedProperties().slice(0, 6)

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-2">
              Hand-picked listings
            </p>
            <h2 className="text-3xl md:text-4xl font-black text-navy">
              Featured Properties
            </h2>
          </div>
          <Link
            href="/properties"
            className="flex items-center gap-2 text-navy font-semibold hover:text-gold transition-colors shrink-0"
          >
            View all 18 properties
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </section>
  )
}
