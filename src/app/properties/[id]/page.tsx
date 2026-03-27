import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import {
  ArrowLeft,
  MapPin,
  Maximize2,
  Phone,
  MessageCircle,
  Mail,
  CheckCircle2,
  Calendar,
  Tag,
} from "lucide-react";
import { properties, getPropertyById, formatPrice, agents, companyEmail } from "@/data/properties";
import Badge from "@/components/ui/Badge";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return properties.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const property = getPropertyById(id);
  if (!property) return { title: "Property Not Found" };
  return {
    title: property.title,
    description: property.description.slice(0, 160),
  };
}

const typeLabels: Record<string, string> = {
  warehouse: "Warehouse",
  land: "Land / Plot",
  residential: "Residential",
  commercial: "Commercial",
  yard: "Open Yard",
};

export default async function PropertyDetailPage({ params }: Props) {
  const { id } = await params;
  const property = getPropertyById(id);
  if (!property) notFound();

  const {
    title,
    location,
    area,
    type,
    listingType,
    size,
    price,
    currency,
    priceUnit,
    description,
    features,
    featured,
    availableFrom,
    vatIncluded,
    unitsAvailable,
    imageUrl,
  } = property;

  const priceDisplay = formatPrice(price, currency, priceUnit);

  const waMessage = encodeURIComponent(
    `Hello A1 Real Estate, I am interested in the property: ${title} (${location}). Please send me more details.`
  );

  return (
    <div className="min-h-screen bg-[#F8F7F4]">
      {/* Breadcrumb */}
      <div className="bg-navy-500 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 text-gray-300 hover:text-gold-400 text-sm transition-colors"
          >
            <ArrowLeft size={15} />
            Back to Properties
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Main content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image */}
            <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden bg-navy-200">
              {imageUrl ? (
                <Image
                  src={imageUrl}
                  alt={title}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-navy-400 to-navy-600 flex items-center justify-center">
                  <span className="text-white/20 text-8xl font-display font-bold">
                    A1
                  </span>
                </div>
              )}
              <div className="absolute top-4 left-4 flex gap-2 flex-wrap">
                <Badge
                  label={listingType === "rent" ? "For Rent" : "For Sale"}
                  variant={listingType === "rent" ? "rent" : "sale"}
                />
                {featured && <Badge label="Featured" variant="featured" />}
              </div>
            </div>

            {/* Title & meta */}
            <div>
              <div className="text-xs font-semibold text-gold-500 uppercase tracking-wider mb-1">
                {typeLabels[type] ?? type}
              </div>
              <h1 className="font-display font-bold text-2xl sm:text-3xl text-navy-500 leading-tight mb-3">
                {title}
              </h1>
              <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-1.5">
                  <MapPin size={14} className="text-gold-400" />
                  {location}
                </span>
                {size > 0 && (
                  <span className="flex items-center gap-1.5">
                    <Maximize2 size={14} />
                    {size.toLocaleString()} SQM
                  </span>
                )}
                {availableFrom && (
                  <span className="flex items-center gap-1.5">
                    <Calendar size={14} />
                    Available from {availableFrom}
                  </span>
                )}
                {unitsAvailable && (
                  <span className="flex items-center gap-1.5">
                    <Tag size={14} />
                    {unitsAvailable} units available
                  </span>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="font-display font-bold text-navy-500 text-lg mb-3">
                Property Description
              </h2>
              <p className="text-gray-600 leading-relaxed">{description}</p>
            </div>

            {/* Features */}
            {features.length > 0 && (
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h2 className="font-display font-bold text-navy-500 text-lg mb-4">
                  Key Features
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-gray-600"
                    >
                      <CheckCircle2
                        size={16}
                        className="text-gold-400 shrink-0 mt-0.5"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Specs table */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="font-display font-bold text-navy-500 text-lg mb-4">
                Property Specs
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Listing Type", value: listingType === "rent" ? "For Rent" : "For Sale" },
                  { label: "Property Type", value: typeLabels[type] ?? type },
                  { label: "Location", value: location },
                  { label: "Area", value: area === "zanzibar" ? "Zanzibar" : "Dar es Salaam" },
                  ...(size > 0 ? [{ label: "Size", value: `${size.toLocaleString()} SQM` }] : []),
                  { label: "Price", value: `${priceDisplay}${vatIncluded === false ? " + VAT" : ""}` },
                  ...(availableFrom ? [{ label: "Available From", value: availableFrom }] : []),
                  ...(unitsAvailable ? [{ label: "Units Available", value: String(unitsAvailable) }] : []),
                ].map(({ label, value }) => (
                  <div key={label} className="bg-gray-50 rounded-xl p-3">
                    <div className="text-xs text-gray-400 mb-0.5">{label}</div>
                    <div className="text-sm font-semibold text-navy-500">
                      {value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Contact sidebar */}
          <div className="space-y-5">
            {/* Price card */}
            <div className="bg-navy-500 rounded-2xl p-6 text-white sticky top-20">
              <div className="text-gray-400 text-sm mb-1">Asking Price</div>
              <div className="text-3xl font-bold text-white mb-0.5">
                {priceDisplay}
              </div>
              {vatIncluded === false && (
                <div className="text-xs text-gold-400 mb-4">+ VAT</div>
              )}

              <div className="border-t border-navy-400 pt-5 space-y-3 mt-3">
                <div className="text-gold-400 font-semibold text-sm uppercase tracking-wider mb-3">
                  Contact Our Agents
                </div>

                {agents.map((agent) => (
                  <div key={agent.name} className="space-y-2">
                    <div className="text-white font-medium text-sm">
                      {agent.name}
                    </div>
                    <a
                      href={`tel:${agent.phone}`}
                      className="flex items-center gap-2 w-full bg-white/10 hover:bg-white/20 text-white py-2.5 px-4 rounded-xl text-sm transition-colors"
                    >
                      <Phone size={15} />
                      {agent.phone}
                    </a>
                    <a
                      href={`https://wa.me/${agent.whatsapp}?text=${waMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 w-full bg-[#25D366] hover:bg-[#1ebe5d] text-white py-2.5 px-4 rounded-xl text-sm transition-colors"
                    >
                      <MessageCircle size={15} />
                      WhatsApp {agent.name.split(" ")[0]}
                    </a>
                  </div>
                ))}

                <a
                  href={`mailto:${companyEmail}?subject=Enquiry: ${title}&body=Hello A1 Real Estate,%0A%0AI am interested in the following property:%0A${title}%0A${location}%0A%0APlease send me more details.%0A%0AThank you.`}
                  className="flex items-center gap-2 w-full border border-gold-400 text-gold-400 hover:bg-gold-400 hover:text-navy-500 py-2.5 px-4 rounded-xl text-sm transition-colors mt-2"
                >
                  <Mail size={15} />
                  Email Enquiry
                </a>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
              <div className="bg-gray-100 h-48 flex items-center justify-center">
                <div className="text-center text-gray-400">
                  <MapPin size={28} className="mx-auto mb-2" />
                  <div className="text-sm font-medium">{location}</div>
                  <div className="text-xs mt-1">
                    Contact us for precise location
                  </div>
                </div>
              </div>
              <div className="p-4">
                <a
                  href={`https://www.google.com/maps/search/${encodeURIComponent(location)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full text-sm text-navy-500 hover:text-gold-500 font-medium transition-colors"
                >
                  <MapPin size={13} />
                  View on Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
