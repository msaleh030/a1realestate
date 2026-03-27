import { Property } from "@/types/property";

export const properties: Property[] = [
  // ─── FOR RENT ────────────────────────────────────────────────────────────
  {
    id: "kurasini-warehouse-2500",
    title: "Kurasini Warehouse – 2,500 SQM",
    location: "Kurasini, Dar es Salaam",
    area: "dar-es-salaam",
    type: "warehouse",
    listingType: "rent",
    size: 2500,
    price: 5,
    currency: "USD",
    priceUnit: "per_sqm",
    description:
      "Spacious industrial warehouse in the prime Kurasini industrial zone. Excellent access for trucks and containers. Ideal for logistics, storage, or light manufacturing operations.",
    features: [
      "Heavy truck access",
      "Container-ready loading bays",
      "High clearance roof",
      "Secure perimeter",
      "Proximity to Dar es Salaam Port",
    ],
    featured: true,
    vatIncluded: false,
    imageUrl:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80",
  },
  {
    id: "kurasini-warehouse-1300",
    title: "Kurasini Warehouse – 1,300 SQM",
    location: "Kurasini, Dar es Salaam",
    area: "dar-es-salaam",
    type: "warehouse",
    listingType: "rent",
    size: 1300,
    price: 15000,
    currency: "TZS",
    priceUnit: "per_sqm",
    description:
      "Well-situated industrial warehouse in Kurasini. Good road access, suitable for storage, logistics distribution, or light manufacturing. Competitively priced in TZS.",
    features: [
      "Good road access",
      "Loading bay",
      "Storage-ready",
      "Industrial zone location",
    ],
    featured: false,
    imageUrl:
      "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&q=80",
  },
  {
    id: "pugu-nyerere-warehouse-735",
    title: "Pugu / Nyerere Road Warehouse – 735 SQM",
    location: "Pugu Road / Nyerere Road (near Mfugali Bridge), Dar es Salaam",
    area: "dar-es-salaam",
    type: "warehouse",
    listingType: "rent",
    size: 735,
    price: 6,
    currency: "USD",
    priceUnit: "per_sqm",
    description:
      "Conveniently located warehouse near the Mfugali Bridge on Pugu/Nyerere Road. Easy access from the main road. Ideal for warehouse or workshop use. Available from May.",
    features: [
      "Main road frontage",
      "Easy truck access",
      "Workshop-suitable",
      "Near Nyerere Road junction",
    ],
    featured: false,
    vatIncluded: false,
    availableFrom: "May 2025",
    imageUrl:
      "https://images.unsplash.com/photo-1565891741441-64926e441838?w=800&q=80",
  },
  {
    id: "nyerere-open-yard-1200",
    title: "Nyerere Road Open Yard – 1,200 SQM",
    location: "Nyerere Road, Dar es Salaam",
    area: "dar-es-salaam",
    type: "yard",
    listingType: "rent",
    size: 1200,
    price: 3,
    currency: "USD",
    priceUnit: "per_sqm",
    description:
      "Prime open yard on Nyerere Road, suitable for container storage, vehicle parking, or outdoor industrial operations. Well-positioned along one of Dar es Salaam's busiest arterial roads.",
    features: [
      "Container storage ready",
      "Vehicle parking",
      "Open yard layout",
      "Nyerere Road access",
    ],
    featured: false,
    imageUrl:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
  },
  {
    id: "mandela-warehouse-2500",
    title: "Mandela Road Warehouse – 2,500 SQM",
    location: "Nelson Mandela Road, Dar es Salaam",
    area: "dar-es-salaam",
    type: "warehouse",
    listingType: "rent",
    size: 2500,
    price: 5,
    currency: "USD",
    priceUnit: "per_sqm",
    description:
      "Large warehouse in a prime industrial location on Nelson Mandela Road. Excellent connectivity to major transport corridors throughout Dar es Salaam.",
    features: [
      "Prime industrial location",
      "Nelson Mandela Road access",
      "Large floor plate",
      "Logistics-ready",
    ],
    featured: true,
    imageUrl:
      "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=800&q=80",
  },
  {
    id: "mandela-warehouse-1500",
    title: "Mandela Road Warehouse – 1,500 SQM",
    location: "Nelson Mandela Road, Dar es Salaam",
    area: "dar-es-salaam",
    type: "warehouse",
    listingType: "rent",
    size: 1500,
    price: 5,
    currency: "USD",
    priceUnit: "per_sqm",
    description:
      "Mid-size industrial warehouse on Nelson Mandela Road. Ideal for storage, distribution, or light manufacturing. Excellent road access and strategic location.",
    features: [
      "Prime industrial location",
      "Good road access",
      "Storage & distribution ready",
      "Flexible layout",
    ],
    featured: false,
    imageUrl:
      "https://images.unsplash.com/photo-1486704155675-e4c07f8ad160?w=800&q=80",
  },
  {
    id: "airport-commercial-compound",
    title: "Airport Area Commercial Compound – Office + Apartment + Yard",
    location: "Behind Julius Nyerere International Airport, Dar es Salaam",
    area: "dar-es-salaam",
    type: "commercial",
    listingType: "rent",
    size: 4300,
    price: 12000,
    currency: "USD",
    priceUnit: "per_month",
    description:
      "Rare full-compound rental behind the international airport. Includes 150 SQM office space, 150 SQM apartment, and a large 3,300 SQM usable yard (excluding godown). Total plot size 4,300 SQM. Ideal for corporate HQ, NGO compound, or logistics base.",
    features: [
      "150 SQM office",
      "150 SQM apartment",
      "3,300 SQM usable yard",
      "4,300 SQM total plot",
      "Airport proximity",
      "Corporate-compound layout",
    ],
    featured: true,
    imageUrl:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
  },
  {
    id: "mandela-warehouse-1300-yard",
    title: "Mandela Road Warehouse 1,300 SQM + 1 Acre Yard",
    location: "Nelson Mandela Road, Dar es Salaam",
    area: "dar-es-salaam",
    type: "warehouse",
    listingType: "rent",
    size: 1300,
    price: 14000,
    currency: "USD",
    priceUnit: "per_month",
    description:
      "Warehouse on Mandela Main Road with an included 1-acre yard. Perfect for businesses needing both covered warehouse space and open yard for vehicles or containers.",
    features: [
      "1,300 SQM warehouse",
      "1 Acre yard included",
      "Mandela Road frontage",
      "Combined indoor/outdoor operations",
    ],
    featured: false,
    imageUrl:
      "https://images.unsplash.com/photo-1590959651373-a3db0f38a961?w=800&q=80",
  },
  {
    id: "sokota-warehouse-1100",
    title: "Sokota Warehouse – 1,100 SQM (Ground + Mezzanine)",
    location: "Sokota, Dar es Salaam",
    area: "dar-es-salaam",
    type: "warehouse",
    listingType: "rent",
    size: 1100,
    price: 6200,
    currency: "USD",
    priceUnit: "per_month",
    description:
      "Multi-level warehouse at Sokota featuring ground floor and mezzanine. Maximises usable space for storage or light industrial use. Modern layout with practical access.",
    features: [
      "Ground floor + mezzanine",
      "1,100 SQM total",
      "Modern design",
      "Storage-optimised layout",
    ],
    featured: false,
    imageUrl:
      "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=800&q=80",
  },
  {
    id: "oyster-bay-villas",
    title: "Oyster Bay Private Villa Compound – 8 Villas (4BR Each)",
    location: "Oyster Bay, Dar es Salaam",
    area: "dar-es-salaam",
    type: "residential",
    listingType: "rent",
    size: 0,
    price: 3500,
    currency: "USD",
    priceUnit: "per_month",
    description:
      "A rare opportunity to rent an entire private compound in prestigious Oyster Bay. 8 spacious villas, each with 4 bedrooms, 3 master bedrooms, modern kitchen, living and dining areas, and a large secure compound with swimming pool. Ideal for embassies, NGOs, or corporate staff housing.",
    features: [
      "8 villas – entire compound",
      "4 bedrooms per villa",
      "3 master bedrooms",
      "Swimming pool",
      "Modern kitchens",
      "Secure compound",
      "Prestigious Oyster Bay location",
      "Ideal for embassies / NGOs / corporates",
    ],
    featured: true,
    unitsAvailable: 8,
    imageUrl:
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&q=80",
  },

  // ─── FOR SALE ────────────────────────────────────────────────────────────
  {
    id: "brand-new-warehouse-200",
    title: "Brand New Warehouse – 200 SQM (Ground + Mezzanine)",
    location: "Dar es Salaam",
    area: "dar-es-salaam",
    type: "warehouse",
    listingType: "sale",
    size: 200,
    price: 250000,
    currency: "USD",
    priceUnit: "total",
    description:
      "Modern brand-new warehouse with ground floor and mezzanine. Suitable for storage, workshop, or light industrial use. 4 units available for purchase. Contemporary design with high-quality finishes.",
    features: [
      "Ground floor + mezzanine",
      "Modern design",
      "4 units available",
      "Storage / workshop / industrial",
      "New construction",
    ],
    featured: true,
    unitsAvailable: 4,
    imageUrl:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80",
  },
  {
    id: "pugu-nyerere-plot-11000",
    title: "Office Building with Warehouses & Yard – 11,000 SQM Plot",
    location: "Pugu / Nyerere Main Road, Dar es Salaam",
    area: "dar-es-salaam",
    type: "commercial",
    listingType: "sale",
    size: 11000,
    price: 8000000,
    currency: "USD",
    priceUnit: "total",
    description:
      "Prime main-road frontage plot on Pugu/Nyerere Road, approx. 2.8 acres. Includes existing office building, warehouses, and yard. Exceptional visibility and accessibility on one of Dar's busiest arterial roads.",
    features: [
      "11,000 SQM (~2.8 acres)",
      "Main road frontage",
      "Existing office building",
      "Warehouses included",
      "Yard included",
      "Prime commercial location",
    ],
    featured: true,
    imageUrl:
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80",
  },
  {
    id: "kinyerezi-12-acre-plot",
    title: "12 Acre Prime Plot – Kinyerezi (Near Airport & TANESCO)",
    location: "Kinyerezi, Dar es Salaam",
    area: "dar-es-salaam",
    type: "land",
    listingType: "sale",
    size: 48562,
    price: 6000000,
    currency: "USD",
    priceUnit: "total",
    description:
      "Large titled plot with full Title Deed, fully fenced, strategically located behind the TANESCO Gas Power Plant in Kinyerezi. Originally planned for 111 villas — 4 sample villas and 1 larger house already constructed. ~5 km from JNIA Airport. Ideal for ICD, industrial park, factories, warehousing & logistics hubs, or large-scale residential/mixed-use development.",
    features: [
      "12 Acres with Title Deed",
      "Fully fenced",
      "4 sample villas constructed",
      "5 km from JNIA Airport",
      "Adjacent to TANESCO gas line",
      "Tar road access",
      "ICD / industrial / residential potential",
    ],
    featured: true,
    imageUrl:
      "https://images.unsplash.com/photo-1500916434205-0c77489c6cf7?w=800&q=80",
  },
  {
    id: "kurasini-icd-plot-3-5-acres",
    title: "3.5 Acre ICD / Dry Port Plot – Kurasini (Near Port)",
    location: "Kurasini, near Immigration, Dar es Salaam",
    area: "dar-es-salaam",
    type: "land",
    listingType: "sale",
    size: 14164,
    price: 5500000,
    currency: "USD",
    priceUnit: "total",
    description:
      "Prime industrial land near Immigration, ~700 m from Kilwa Road, with excellent access to Dar es Salaam Port. Plots 3, 4 & 6 — all fenced and gated with Title Deed available. Ideal for ICD (dry port), logistics, and storage operations. Price negotiable.",
    features: [
      "3.5 Acres (Plots 3, 4 & 6)",
      "All plots fenced and gated",
      "Title Deed available",
      "700 m from Kilwa Road",
      "Port proximity",
      "ICD / logistics ideal",
      "Price negotiable",
    ],
    featured: true,
    imageUrl:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
  },
  {
    id: "mandela-industrial-land-17465",
    title: "Prime Industrial Land – Nelson Mandela Road, 17,465 SQM",
    location: "Nelson Mandela Road, Dar es Salaam",
    area: "dar-es-salaam",
    type: "land",
    listingType: "sale",
    size: 17465,
    price: 3500000,
    currency: "USD",
    priceUnit: "total",
    description:
      "Strategically located industrial property along Nelson Mandela Road with excellent main-road accessibility. Ideal for factory, warehouse/godown, or large-scale logistics and industrial operations. Price negotiable.",
    features: [
      "17,465 SQM",
      "Nelson Mandela Road frontage",
      "Factory / warehouse / logistics suitable",
      "Prime main road access",
      "Price negotiable",
      "Serious buyers only",
    ],
    featured: false,
    imageUrl:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
  },
  {
    id: "zanzibar-beach-cliff-3-5-acres",
    title: "Beach Cliff 3.5 Acres – Nungwi-Kidoti, Zanzibar",
    location: "Nungwi-Kidoti, Zanzibar",
    area: "zanzibar",
    type: "land",
    listingType: "sale",
    size: 14000,
    price: 500000,
    currency: "USD",
    priceUnit: "total",
    description:
      "Stunning 14,000 SQM beach cliff plot in Nungwi-Kidoti, Zanzibar. Fully fenced with Lease document in hand. Suitable for hotel, villa complex, or apartment development with direct sea views.",
    features: [
      "14,000 SQM (3.5 Acres)",
      "Fully fenced",
      "Lease document available",
      "Hotel / villa / apartment potential",
      "Nungwi-Kidoti location",
      "Sea views",
    ],
    featured: true,
    imageUrl:
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800&q=80",
  },
  {
    id: "zanzibar-beach-cliff-80-acres",
    title: "Wide Beach Cliff Property – 80 Acres, Zanzibar",
    location: "Zanzibar",
    area: "zanzibar",
    type: "land",
    listingType: "sale",
    size: 323749,
    price: 3000000,
    currency: "USD",
    priceUnit: "total",
    description:
      "Exceptional wide beach cliff property in a peaceful, green environment in Zanzibar. Features flat, high-quality land surfaces with natural cliff providing direct sea views. Coconut trees and valuable hardwood trees on site. Complete legal ownership documents, electricity and water lines available. Ideal for luxury private residence, beach resort, eco-lodge, or high-end investment.",
    features: [
      "80 Acres",
      "Direct sea views",
      "Complete legal documents",
      "Electricity & water available",
      "Coconut & hardwood trees",
      "Luxury resort / eco-lodge potential",
      "Tax declaration in place",
    ],
    featured: true,
    imageUrl:
      "https://images.unsplash.com/photo-1520520731457-9283dd14aa66?w=800&q=80",
  },
  {
    id: "zanzibar-kidoti-retirement-estate",
    title: "Kidoti Ocean Retirement Estate – 31,000 m², Zanzibar",
    location: "Kidoti, Nungwi, Zanzibar",
    area: "zanzibar",
    type: "residential",
    listingType: "sale",
    size: 31000,
    price: 2800000,
    currency: "USD",
    priceUnit: "total",
    description:
      "Premium boutique luxury living investment in Kidoti, Zanzibar. 31,000 m² of prime land designed as a retirement estate for international retirees. Plans include 25–30 luxury villas, health & wellness centre, social facilities, professional management, and green spaces. Estimated project investment: $13–16M. Estimated revenue: $15–22M. IRR: 18–25%. Payback: 4–6 years.",
    features: [
      "31,000 m² land",
      "25–30 luxury villas planned",
      "Health & wellness centre",
      "Social facilities",
      "International retiree target market",
      "IRR: 18–25%",
      "Payback: 4–6 years",
      "European & Asian market appeal",
    ],
    featured: true,
    imageUrl:
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80",
  },
];

export const agents = [
  {
    name: "Ali Satchu",
    phone: "+255742694998",
    whatsapp: "255742694998",
  },
  {
    name: "Komail Dharamsi",
    phone: "+255784566245",
    whatsapp: "255784566245",
  },
];

export const companyEmail = "A1realestatetz@gmail.com";

export function getPropertyById(id: string): Property | undefined {
  return properties.find((p) => p.id === id);
}

export function getFeaturedProperties(): Property[] {
  return properties.filter((p) => p.featured);
}

export function formatPrice(
  price: number,
  currency: string,
  priceUnit: string
): string {
  if (price === 0) return "Price on request";

  const formatted =
    currency === "TZS"
      ? `TZS ${price.toLocaleString()}`
      : `USD ${price.toLocaleString()}`;

  switch (priceUnit) {
    case "per_sqm":
      return `${formatted} / SQM`;
    case "per_month":
      return `${formatted} / month`;
    case "total":
      return formatted;
    default:
      return formatted;
  }
}
