import { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import StatsSection from "@/components/home/StatsSection";
import PropertyTypesGrid from "@/components/home/PropertyTypesGrid";
import FeaturedProperties from "@/components/home/FeaturedProperties";
import CTASection from "@/components/home/CTASection";

export const metadata: Metadata = {
  title: "A1 Real Estate Agency – Tanzania | Warehouses, Land & Commercial",
  description:
    "Find warehouses, industrial land, commercial spaces and luxury villas for rent or sale in Dar es Salaam and Zanzibar. Tanzania's trusted real estate agency.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <PropertyTypesGrid />
      <FeaturedProperties />
      <CTASection />
    </>
  );
}
