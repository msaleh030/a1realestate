export type PropertyArea = "dar-es-salaam" | "zanzibar";
export type PropertyType =
  | "warehouse"
  | "land"
  | "residential"
  | "commercial"
  | "yard";
export type ListingType = "rent" | "sale";
export type Currency = "USD" | "TZS";
export type PriceUnit = "per_sqm" | "per_month" | "total";

export interface Property {
  id: string;
  title: string;
  location: string;
  area: PropertyArea;
  type: PropertyType;
  listingType: ListingType;
  size: number; // sqm
  price: number;
  currency: Currency;
  priceUnit: PriceUnit;
  description: string;
  features: string[];
  featured: boolean;
  availableFrom?: string;
  vatIncluded?: boolean;
  unitsAvailable?: number;
  imageUrl?: string;
}

export interface Agent {
  name: string;
  phone: string;
  whatsapp: string;
}
