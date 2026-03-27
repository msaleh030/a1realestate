import Link from "next/link";
import Image from "next/image";
import { MapPin, Maximize2, ArrowRight, Star } from "lucide-react";
import { Property } from "@/types/property";
import { formatPrice } from "@/data/properties";
import Badge from "./Badge";

interface PropertyCardProps {
  property: Property;
}

const typeLabels: Record<string, string> = {
  warehouse: "Warehouse",
  land: "Land / Plot",
  residential: "Residential",
  commercial: "Commercial",
  yard: "Open Yard",
};

export default function PropertyCard({ property }: PropertyCardProps) {
  const {
    id,
    title,
    location,
    type,
    listingType,
    size,
    price,
    currency,
    priceUnit,
    featured,
    availableFrom,
    vatIncluded,
    imageUrl,
  } = property;

  const priceDisplay = formatPrice(price, currency, priceUnit);

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md card-hover border border-gray-100 flex flex-col">
      {/* Image */}
      <div className="relative h-52 bg-navy-100 overflow-hidden">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-navy-400 to-navy-600 flex items-center justify-center">
            <span className="text-white/30 text-5xl font-display font-bold">
              A1
            </span>
          </div>
        )}
        {/* Overlay badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          <Badge
            label={listingType === "rent" ? "For Rent" : "For Sale"}
            variant={listingType === "rent" ? "rent" : "sale"}
          />
          {featured && (
            <Badge label="Featured" variant="featured" />
          )}
          {availableFrom && (
            <Badge label={`From ${availableFrom}`} variant="available" />
          )}
        </div>
        {featured && (
          <div className="absolute top-3 right-3">
            <Star
              size={18}
              className="text-gold-400 fill-gold-400 drop-shadow"
            />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        {/* Type tag */}
        <span className="text-xs font-medium text-gold-500 uppercase tracking-wider mb-1">
          {typeLabels[type] ?? type}
        </span>

        {/* Title */}
        <h3 className="font-display font-bold text-navy-500 text-lg leading-tight line-clamp-2 mb-2">
          {title}
        </h3>

        {/* Location */}
        <div className="flex items-center gap-1.5 text-sm text-gray-500 mb-3">
          <MapPin size={13} className="shrink-0 text-gold-400" />
          <span className="truncate">{location}</span>
        </div>

        {/* Size */}
        {size > 0 && (
          <div className="flex items-center gap-1.5 text-sm text-gray-500 mb-4">
            <Maximize2 size={13} className="shrink-0" />
            <span>{size.toLocaleString()} SQM</span>
          </div>
        )}

        <div className="mt-auto">
          {/* Price */}
          <div className="mb-4">
            <div className="text-2xl font-bold text-navy-500">
              {priceDisplay}
            </div>
            {vatIncluded === false && (
              <div className="text-xs text-gray-400 mt-0.5">+ VAT</div>
            )}
          </div>

          {/* CTA */}
          <Link
            href={`/properties/${id}`}
            className="flex items-center justify-center gap-2 w-full bg-navy-500 hover:bg-navy-400 text-white font-semibold py-2.5 rounded-xl transition-colors text-sm"
          >
            View Details
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
}
