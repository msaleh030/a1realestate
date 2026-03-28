'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Search, MapPin, Home } from 'lucide-react'

export default function HeroSection() {
  const router = useRouter()
  const [type, setType] = useState('')
  const [area, setArea] = useState('')
  const [listingType, setListingType] = useState('')

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    const params = new URLSearchParams()
    if (type) params.set('type', type)
    if (area) params.set('area', area)
    if (listingType) params.set('listingType', listingType)
    router.push(`/properties?${params.toString()}`)
  }

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&q=85)',
        }}
      />
      <div className="absolute inset-0 bg-navy/75" />

      {/* Gold accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Pre-heading */}
        <div className="inline-flex items-center gap-2 bg-gold/20 border border-gold/40 text-gold-light text-sm font-medium px-4 py-2 rounded-full mb-6">
          <MapPin size={14} />
          Dar es Salaam · Zanzibar · Tanzania
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-[1.05]">
          Find Your Perfect{' '}
          <span className="text-gold block sm:inline">Property</span>
        </h1>

        <p className="text-lg sm:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
          Warehouses, land, and Zanzibar properties for rent and sale across Tanzania.
        </p>

        {/* Search Bar */}
        <form
          onSubmit={handleSearch}
          className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 sm:p-5 max-w-3xl mx-auto"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
            <div className="relative">
              <Home size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full pl-9 pr-4 py-3 rounded-xl bg-white text-navy text-sm font-medium border-0 focus:outline-none focus:ring-2 focus:ring-gold appearance-none cursor-pointer"
              >
                <option value="">All Property Types</option>
                <option value="warehouse">Warehouse</option>
                <option value="land">Land & Plots</option>
                <option value="commercial">Commercial</option>
                <option value="residential">Residential</option>
                <option value="yard">Open Yard</option>
              </select>
            </div>

            <div className="relative">
              <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <select
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="w-full pl-9 pr-4 py-3 rounded-xl bg-white text-navy text-sm font-medium border-0 focus:outline-none focus:ring-2 focus:ring-gold appearance-none cursor-pointer"
              >
                <option value="">All Areas</option>
                <option value="dar-es-salaam">Dar es Salaam</option>
                <option value="zanzibar">Zanzibar</option>
              </select>
            </div>

            <div className="relative">
              <select
                value={listingType}
                onChange={(e) => setListingType(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white text-navy text-sm font-medium border-0 focus:outline-none focus:ring-2 focus:ring-gold appearance-none cursor-pointer"
              >
                <option value="">Rent or Sale</option>
                <option value="rent">For Rent</option>
                <option value="sale">For Sale</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto bg-gold hover:bg-gold-dark text-navy font-bold px-8 py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2 text-base shadow-lg"
          >
            <Search size={18} />
            Search Properties
          </button>
        </form>

        {/* Quick stats */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-gray-300">
          <span>18+ Active Listings</span>
          <span className="text-gold">·</span>
          <span>2 Cities</span>
          <span className="text-gold">·</span>
          <span>10+ Years Experience</span>
          <span className="text-gold">·</span>
          <span>100+ Happy Clients</span>
        </div>
      </div>
    </section>
  )
}
