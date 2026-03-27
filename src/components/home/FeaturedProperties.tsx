import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedProperties } from "@/data/properties";
import PropertyCard from "@/components/ui/PropertyCard";

export default function FeaturedProperties() {
  const featured = getFeaturedProperties().slice(0, 6);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="section-title">Featured Properties</h2>
            <p className="section-subtitle">
              Hand-picked industrial, commercial and investment opportunities
              across Tanzania.
            </p>
          </div>
          <Link
            href="/properties"
            className="flex items-center gap-1.5 text-sm font-semibold text-gold-400 hover:text-gold-500 transition-colors shrink-0"
          >
            View All Properties
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </section>
  );
}
