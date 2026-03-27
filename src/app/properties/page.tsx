"use client";

import { Suspense, useState, useEffect, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, SlidersHorizontal, X, LayoutGrid, List } from "lucide-react";
import { properties } from "@/data/properties";
import { PropertyType, PropertyArea } from "@/types/property";
import PropertyCard from "@/components/ui/PropertyCard";

const typeOptions: { value: string; label: string }[] = [
  { value: "", label: "All Types" },
  { value: "warehouse", label: "Warehouse" },
  { value: "land", label: "Land / Plot" },
  { value: "commercial", label: "Commercial" },
  { value: "residential", label: "Residential" },
  { value: "yard", label: "Open Yard" },
];

const listingOptions = [
  { value: "", label: "Rent & Sale" },
  { value: "rent", label: "For Rent" },
  { value: "sale", label: "For Sale" },
];

const areaOptions = [
  { value: "", label: "All Areas" },
  { value: "dar-es-salaam", label: "Dar es Salaam" },
  { value: "zanzibar", label: "Zanzibar" },
];

function PropertiesPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [listing, setListing] = useState(searchParams.get("listing") ?? "");
  const [type, setType] = useState(searchParams.get("type") ?? "");
  const [area, setArea] = useState(searchParams.get("area") ?? "");
  const [search, setSearch] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");

  // Sync filters to URL params
  useEffect(() => {
    const params = new URLSearchParams();
    if (listing) params.set("listing", listing);
    if (type) params.set("type", type);
    if (area) params.set("area", area);
    router.replace(`/properties?${params.toString()}`, { scroll: false });
  }, [listing, type, area, router]);

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      if (listing && p.listingType !== listing) return false;
      if (type && p.type !== (type as PropertyType)) return false;
      if (area && p.area !== (area as PropertyArea)) return false;
      if (search) {
        const q = search.toLowerCase();
        return (
          p.title.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [listing, type, area, search]);

  const hasFilters = listing || type || area || search;

  function clearFilters() {
    setListing("");
    setType("");
    setArea("");
    setSearch("");
  }

  return (
    <div className="min-h-screen bg-[#F8F7F4]">
      {/* Page header */}
      <div className="bg-navy-500 pt-10 pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-2">
            All Properties
          </h1>
          <p className="text-gray-300">
            {filtered.length} listing{filtered.length !== 1 ? "s" : ""} found
            in Tanzania
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 pb-16">
        {/* Filter bar */}
        <div className="bg-white rounded-2xl shadow-lg p-4 mb-8 flex flex-col gap-3">
          {/* Search */}
          <div className="relative">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search by title, location or keyword…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gold-400"
            />
          </div>

          {/* Filter dropdowns */}
          <div className="flex flex-wrap gap-3 items-center">
            <SlidersHorizontal size={15} className="text-gray-400 shrink-0" />

            <select
              value={listing}
              onChange={(e) => setListing(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gold-400 bg-gray-50"
            >
              {listingOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>

            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gold-400 bg-gray-50"
            >
              {typeOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>

            <select
              value={area}
              onChange={(e) => setArea(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gold-400 bg-gray-50"
            >
              {areaOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>

            {hasFilters && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-1 text-xs text-red-500 hover:text-red-600 font-medium ml-1"
              >
                <X size={13} /> Clear
              </button>
            )}

            {/* View toggle */}
            <div className="ml-auto flex gap-1 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setView("grid")}
                className={`p-1.5 rounded-md transition-colors ${
                  view === "grid"
                    ? "bg-white text-navy-500 shadow-sm"
                    : "text-gray-400 hover:text-gray-600"
                }`}
                aria-label="Grid view"
              >
                <LayoutGrid size={16} />
              </button>
              <button
                onClick={() => setView("list")}
                className={`p-1.5 rounded-md transition-colors ${
                  view === "list"
                    ? "bg-white text-navy-500 shadow-sm"
                    : "text-gray-400 hover:text-gray-600"
                }`}
                aria-label="List view"
              >
                <List size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Results */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-navy-500 mb-2">
              No properties found
            </h3>
            <p className="text-gray-500 mb-6">
              Try adjusting your filters or search terms.
            </p>
            <button onClick={clearFilters} className="btn-primary">
              Clear All Filters
            </button>
          </div>
        ) : (
          <div
            className={
              view === "grid"
                ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                : "flex flex-col gap-4"
            }
          >
            {filtered.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function PropertiesPageWrapper() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F8F7F4] flex items-center justify-center">
          <div className="text-navy-500 text-lg font-semibold">Loading properties…</div>
        </div>
      }
    >
      <PropertiesPage />
    </Suspense>
  );
}
