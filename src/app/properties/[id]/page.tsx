import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  ArrowLeft,
  MapPin,
  Maximize2,
  Tag,
  CheckCircle2,
  Phone,
  MessageCircle,
  Mail,
  Calendar,
  Building2,
  Share2,
} from 'lucide-react'
import { properties, getPropertyById } from '@/data/properties'
import { formatPrice, formatSize, typeLabel } from '@/lib/utils'
import Badge from '@/components/ui/Badge'
import ShareButton from '@/components/ui/ShareButton'

interface Props {
  params: { id: string }
}

export async function generateStaticParams() {
  return properties.map((p) => ({ id: p.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const property = getPropertyById(params.id)
  if (!property) return { title: 'Property Not Found' }
  return {
    title: property.title,
    description: property.description.slice(0, 155),
  }
}

const FALLBACK_IMAGES: Record<string, string> = {
  warehouse: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&q=85',
  land: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&q=85',
  residential: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=85',
  commercial: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=85',
  yard: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=1200&q=85',
}

export default function PropertyDetailPage({ params }: Props) {
  const property = getPropertyById(params.id)
  if (!property) notFound()

  const imageUrl = property.imageUrl ?? FALLBACK_IMAGES[property.type] ?? FALLBACK_IMAGES.warehouse

  const whatsappMessage = encodeURIComponent(
    `Hi, I'm interested in the following property from A1 Real Estate:\n\n` +
    `*${property.title}*\n` +
    `📍 ${property.location}\n` +
    `💰 ${formatPrice(property.price, property.currency, property.priceUnit)}${property.vatIncluded === false ? ' + VAT' : ''}\n` +
    `📐 ${property.size > 0 ? formatSize(property.size) : 'See listing'}\n\n` +
    `Could you please send me more details and arrange a viewing?`
  )

  const mapQuery = encodeURIComponent(`${property.location}, Tanzania`)

  return (
    <div className="min-h-screen bg-background">
      {/* Back link */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-navy transition-colors font-medium"
          >
            <ArrowLeft size={16} />
            Back to listings
          </Link>
          <ShareButton title={property.title} />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image */}
            <div className="relative rounded-2xl overflow-hidden h-72 md:h-96 bg-gray-100">
              <Image
                src={imageUrl}
                alt={property.title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
              />
              <div className="absolute top-4 left-4 flex gap-2 flex-wrap">
                <Badge variant={property.listingType === 'rent' ? 'rent' : 'sale'}>
                  {property.listingType === 'rent' ? 'For Rent' : 'For Sale'}
                </Badge>
                {property.featured && <Badge variant="featured">Featured</Badge>}
              </div>
            </div>

            {/* Title & Location */}
            <div>
              <h1 className="text-2xl md:text-3xl font-black text-navy mb-2">
                {property.title}
              </h1>
              <div className="flex items-center gap-2 text-text-muted">
                <MapPin size={16} className="text-gold shrink-0" />
                <span>{property.location}</span>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-white rounded-xl p-4 border border-gray-100">
                <p className="text-xs text-text-muted mb-1">Type</p>
                <p className="font-bold text-navy">{typeLabel(property.type)}</p>
              </div>
              {property.size > 0 && (
                <div className="bg-white rounded-xl p-4 border border-gray-100">
                  <p className="text-xs text-text-muted mb-1">Size</p>
                  <p className="font-bold text-navy">{formatSize(property.size)}</p>
                </div>
              )}
              <div className="bg-white rounded-xl p-4 border border-gray-100">
                <p className="text-xs text-text-muted mb-1">Listing</p>
                <p className="font-bold text-navy capitalize">{property.listingType}</p>
              </div>
              <div className="bg-white rounded-xl p-4 border border-gray-100">
                <p className="text-xs text-text-muted mb-1">Area</p>
                <p className="font-bold text-navy">
                  {property.area === 'dar-es-salaam' ? 'Dar es Salaam' : 'Zanzibar'}
                </p>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <h2 className="text-lg font-bold text-navy mb-3 flex items-center gap-2">
                <Building2 size={18} className="text-gold" />
                About this Property
              </h2>
              <p className="text-text-muted leading-relaxed">{property.description}</p>
            </div>

            {/* Features */}
            {property.features.length > 0 && (
              <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <h2 className="text-lg font-bold text-navy mb-4 flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-gold" />
                  Features
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {property.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-text-muted">
                      <span className="w-5 h-5 bg-gold-light rounded-full flex items-center justify-center shrink-0">
                        <CheckCircle2 size={11} className="text-gold" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Specs Table */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <h2 className="text-lg font-bold text-navy mb-4 flex items-center gap-2">
                <Tag size={18} className="text-gold" />
                Specifications
              </h2>
              <table className="w-full text-sm">
                <tbody className="divide-y divide-gray-100">
                  {[
                    ['Type', typeLabel(property.type)],
                    ['Listing', property.listingType === 'rent' ? 'For Rent' : 'For Sale'],
                    ['Area', property.area === 'dar-es-salaam' ? 'Dar es Salaam' : 'Zanzibar'],
                    ...(property.size > 0 ? [['Size', `${property.size.toLocaleString()} SQM`]] : []),
                    ['Price', formatPrice(property.price, property.currency, property.priceUnit)],
                    ['Currency', property.currency],
                    ...(property.vatIncluded === false ? [['VAT', 'Not included']] : []),
                    ...(property.unitsAvailable ? [['Units Available', String(property.unitsAvailable)]] : []),
                    ...(property.availableFrom ? [['Available From', property.availableFrom]] : []),
                  ].map(([label, value]) => (
                    <tr key={label} className="hover:bg-gray-50">
                      <td className="py-3 pr-4 font-semibold text-navy w-40">{label}</td>
                      <td className="py-3 text-text-muted">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Map Card */}
            <a
              href={`https://maps.google.com/?q=${mapQuery}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md transition-shadow group"
            >
              {/* Styled map placeholder */}
              <div className="relative h-44 bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center overflow-hidden">
                {/* Grid lines mimicking a map */}
                <div className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: 'linear-gradient(#93c5fd 1px, transparent 1px), linear-gradient(90deg, #93c5fd 1px, transparent 1px)',
                    backgroundSize: '32px 32px',
                  }}
                />
                {/* Road lines */}
                <div className="absolute inset-0 flex items-center justify-center opacity-30">
                  <div className="w-full h-0.5 bg-blue-300 absolute" style={{ top: '40%' }} />
                  <div className="w-full h-0.5 bg-blue-300 absolute" style={{ top: '65%' }} />
                  <div className="h-full w-0.5 bg-blue-300 absolute" style={{ left: '35%' }} />
                  <div className="h-full w-0.5 bg-blue-300 absolute" style={{ left: '70%' }} />
                </div>
                {/* Pin */}
                <div className="relative flex flex-col items-center gap-2 z-10">
                  <div className="w-12 h-12 bg-navy rounded-full flex items-center justify-center shadow-lg ring-4 ring-white group-hover:scale-110 transition-transform">
                    <MapPin size={22} className="text-gold" fill="#C9A84C" />
                  </div>
                  <div className="bg-white px-3 py-1.5 rounded-full shadow text-xs font-semibold text-navy whitespace-nowrap">
                    {property.location}
                  </div>
                </div>
              </div>
              <div className="px-5 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-semibold text-navy">
                  <MapPin size={14} className="text-gold" />
                  View on Google Maps
                </div>
                <span className="text-xs text-text-muted group-hover:text-navy transition-colors">Opens in new tab →</span>
              </div>
            </a>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Price & Contact Card */}
            <div className="bg-navy rounded-2xl p-6 text-white sticky top-24">
              <p className="text-gray-400 text-sm mb-1">
                {property.priceUnit === 'total' ? 'Asking Price' : 'Rate'}
              </p>
              <p className="text-3xl font-black text-gold mb-1">
                {formatPrice(property.price, property.currency, property.priceUnit)}
              </p>
              {property.vatIncluded === false && (
                <p className="text-xs text-gray-400 mb-1">+ VAT</p>
              )}
              {property.availableFrom && (
                <div className="flex items-center gap-2 text-sm text-gray-300 mb-1">
                  <Calendar size={13} className="text-gold" />
                  Available from {property.availableFrom}
                </div>
              )}

              <div className="border-t border-white/10 pt-5 mt-4 space-y-2.5">
                <p className="text-xs text-gray-400 uppercase tracking-wide font-semibold mb-3">
                  Enquire about this property
                </p>

                {/* WhatsApp Ali — pre-filled with property details */}
                <a
                  href={`https://wa.me/255742694998?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-[#25D366] hover:bg-[#20b858] text-white font-semibold px-4 py-3 rounded-xl transition-colors w-full"
                >
                  <MessageCircle size={18} />
                  WhatsApp Ali
                </a>

                {/* WhatsApp Komail — pre-filled with property details */}
                <a
                  href={`https://wa.me/255778123456?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-[#25D366]/80 hover:bg-[#25D366] text-white font-semibold px-4 py-3 rounded-xl transition-colors w-full"
                >
                  <MessageCircle size={18} />
                  WhatsApp Komail
                </a>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <a
                    href="tel:+255742694998"
                    className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-medium px-3 py-2.5 rounded-xl transition-colors text-sm justify-center"
                  >
                    <Phone size={15} className="text-gold" />
                    Ali
                  </a>
                  <a
                    href="tel:+255778123456"
                    className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-medium px-3 py-2.5 rounded-xl transition-colors text-sm justify-center"
                  >
                    <Phone size={15} className="text-gold" />
                    Komail
                  </a>
                </div>

                <a
                  href={`mailto:info@a1realestate.co.tz?subject=${encodeURIComponent('Enquiry: ' + property.title)}&body=${encodeURIComponent(`Hi,\n\nI am interested in: ${property.title}\nLocation: ${property.location}\nPrice: ${formatPrice(property.price, property.currency, property.priceUnit)}\n\nPlease send me more details.\n\nThank you`)}`}
                  className="flex items-center gap-3 bg-gold hover:bg-gold-dark text-navy font-semibold px-4 py-3 rounded-xl transition-colors w-full"
                >
                  <Mail size={18} />
                  Email Enquiry
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
