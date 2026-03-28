import Image from 'next/image'
import Link from 'next/link'
import { MapPin, Maximize2, ArrowRight } from 'lucide-react'
import Badge from './Badge'
import { Property } from '@/types/property'
import { formatPrice, formatSize, typeLabel } from '@/lib/utils'

interface PropertyCardProps {
  property: Property
}

const FALLBACK_IMAGES: Record<string, string> = {
  warehouse:
    'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&q=80',
  land: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80',
  residential:
    'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&q=80',
  commercial:
    'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80',
  yard: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=600&q=80',
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const imageUrl =
    property.imageUrl ?? FALLBACK_IMAGES[property.type] ?? FALLBACK_IMAGES.warehouse

  return (
    <article className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group flex flex-col">
      {/* Image */}
      <div className="relative h-52 overflow-hidden bg-gray-100">
        <Image
          src={imageUrl}
          alt={property.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* Badges overlay */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <Badge variant={property.listingType === 'rent' ? 'rent' : 'sale'}>
            {property.listingType === 'rent' ? 'For Rent' : 'For Sale'}
          </Badge>
          {property.featured && <Badge variant="featured">Featured</Badge>}
        </div>
        {/* Type badge top-right */}
        <div className="absolute top-3 right-3">
          <span className="bg-black/50 backdrop-blur-sm text-white text-xs font-semibold px-2.5 py-1 rounded-full">
            {typeLabel(property.type)}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-bold text-navy text-base leading-snug mb-2 group-hover:text-gold transition-colors line-clamp-2">
          {property.title}
        </h3>

        <div className="flex items-center gap-1.5 text-text-muted text-sm mb-4">
          <MapPin size={14} className="shrink-0 text-gold" />
          <span className="truncate">{property.location}</span>
        </div>

        {/* Size */}
        {property.size > 0 && (
          <div className="flex items-center gap-1.5 text-sm text-text-muted mb-4">
            <Maximize2 size={14} className="shrink-0 text-gold" />
            <span>{formatSize(property.size)}</span>
          </div>
        )}

        <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
          {/* Price */}
          <div>
            <p className="text-xs text-text-muted mb-0.5">
              {property.priceUnit === 'total' ? 'Price' : 'Rate'}
            </p>
            <p className="font-bold text-navy text-base">
              {formatPrice(property.price, property.currency, property.priceUnit)}
            </p>
            {property.vatIncluded === false && (
              <p className="text-xs text-text-muted">+ VAT</p>
            )}
          </div>

          {/* CTA */}
          <Link
            href={`/properties/${property.id}`}
            className="flex items-center gap-1.5 bg-navy hover:bg-navy-light text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors"
          >
            View
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  )
}
