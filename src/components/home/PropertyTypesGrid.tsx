import Link from 'next/link'
import Image from 'next/image'

const types = [
  {
    label: 'Warehouses',
    href: '/properties?type=warehouse',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&q=80',
    count: 7,
    description: 'Industrial & logistics facilities',
  },
  {
    label: 'Land & Plots',
    href: '/properties?type=land',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80',
    count: 5,
    description: 'Prime development land',
  },
  {
    label: 'Residential',
    href: '/properties?type=residential',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&q=80',
    count: 2,
    description: 'Villas & compounds',
  },
  {
    label: 'Commercial',
    href: '/properties?type=commercial',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80',
    count: 1,
    description: 'Offices & mixed-use',
  },
  {
    label: 'Zanzibar',
    href: '/properties?area=zanzibar',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80',
    count: 3,
    description: 'Ocean & beach properties',
  },
]

export default function PropertyTypesGrid() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-2">
            Browse by category
          </p>
          <h2 className="text-3xl md:text-4xl font-black text-navy">
            Property Categories
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {types.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className="group relative rounded-2xl overflow-hidden h-56 md:h-64 shadow-sm hover:shadow-xl transition-shadow"
            >
              <Image
                src={t.image}
                alt={t.label}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 20vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="text-white font-bold text-base leading-tight">{t.label}</p>
                <p className="text-gray-300 text-xs mt-0.5">{t.description}</p>
                <span className="inline-block mt-2 bg-gold/90 text-navy text-xs font-bold px-2 py-0.5 rounded-full">
                  {t.count} listings
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
