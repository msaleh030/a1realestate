"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, MapPin, Home } from "lucide-react";

export default function HeroSection() {
  const router = useRouter();
  const [listing, setListing] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [location, setLocation] = useState("");

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (listing) params.set("listing", listing);
    if (propertyType) params.set("type", propertyType);
    if (location) params.set("area", location);
    router.push(`/properties?${params.toString()}`);
  }

  return (
    <section className="relative min-h-[88vh] flex items-center overflow-hidden bg-hero-pattern">
      {/* Background pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C9A84C' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Gold accent bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold-400 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center w-full">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 bg-gold-400/10 border border-gold-400/30 text-gold-300 text-sm font-medium px-4 py-2 rounded-full mb-6">
          <span className="w-1.5 h-1.5 bg-gold-400 rounded-full animate-pulse" />
          Tanzania&#39;s Premier Real Estate Agency
        </div>

        {/* Headline */}
        <h1 className="font-display font-bold text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight mb-6">
          Find Your Perfect
          <br />
          <span className="text-gold-400">Property in Tanzania</span>
        </h1>

        {/* Subheading */}
        <p className="text-gray-300 text-lg sm:text-xl max-w-2xl mx-auto mb-10">
          Industrial warehouses, prime land, commercial spaces & luxury
          residences across Dar es Salaam and Zanzibar.
        </p>

        {/* Search card */}
        <div className="bg-white rounded-2xl shadow-2xl p-4 sm:p-6 max-w-3xl mx-auto">
          <form onSubmit={handleSearch}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
              {/* Listing type */}
              <div className="relative">
                <Home
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <select
                  value={listing}
                  onChange={(e) => setListing(e.target.value)}
                  className="w-full pl-9 pr-3 py-3 border border-gray-200 rounded-xl text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-gold-400 bg-gray-50 appearance-none"
                >
                  <option value="">Buy or Rent?</option>
                  <option value="sale">For Sale</option>
                  <option value="rent">For Rent</option>
                </select>
              </div>

              {/* Property type */}
              <div className="relative">
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full pl-9 pr-3 py-3 border border-gray-200 rounded-xl text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-gold-400 bg-gray-50 appearance-none"
                >
                  <option value="">Property Type</option>
                  <option value="warehouse">Warehouse</option>
                  <option value="land">Land / Plot</option>
                  <option value="commercial">Commercial</option>
                  <option value="residential">Residential</option>
                  <option value="yard">Open Yard</option>
                </select>
              </div>

              {/* Location */}
              <div className="relative">
                <MapPin
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full pl-9 pr-3 py-3 border border-gray-200 rounded-xl text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-gold-400 bg-gray-50 appearance-none"
                >
                  <option value="">Location</option>
                  <option value="dar-es-salaam">Dar es Salaam</option>
                  <option value="zanzibar">Zanzibar</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full btn-primary justify-center py-3.5 text-base rounded-xl"
            >
              <Search size={18} />
              Search Properties
            </button>
          </form>
        </div>

        {/* Quick tags */}
        <div className="flex flex-wrap justify-center gap-2 mt-6">
          {[
            { label: "Warehouses for Rent", q: "listing=rent&type=warehouse" },
            { label: "Industrial Land", q: "listing=sale&type=land" },
            { label: "Zanzibar Plots", q: "area=zanzibar" },
            { label: "Commercial Spaces", q: "type=commercial" },
          ].map((tag) => (
            <a
              key={tag.q}
              href={`/properties?${tag.q}`}
              className="text-xs text-gray-300 border border-white/20 hover:border-gold-400 hover:text-gold-400 px-3 py-1.5 rounded-full transition-colors"
            >
              {tag.label}
            </a>
          ))}
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
        >
          <path
            d="M0 60L1440 60L1440 0C1440 0 1080 60 720 30C360 0 0 30 0 30L0 60Z"
            fill="#F8F7F4"
          />
        </svg>
      </div>
    </section>
  );
}
