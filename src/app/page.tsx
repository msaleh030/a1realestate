import type { Metadata } from 'next'
import HeroSection from '@/components/home/HeroSection'
import StatsSection from '@/components/home/StatsSection'
import FeaturedProperties from '@/components/home/FeaturedProperties'
import PropertyTypesGrid from '@/components/home/PropertyTypesGrid'
import CTASection from '@/components/home/CTASection'

export const metadata: Metadata = {
  title: 'A1 Real Estate Agency | Dar es Salaam & Zanzibar',
  description:
    'Tanzania\'s trusted real estate agency. Warehouses, land, commercial and residential properties for rent and sale in Dar es Salaam and Zanzibar.',
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <FeaturedProperties />
      <PropertyTypesGrid />
      <CTASection />
    </>
  )
}
