import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/ui/WhatsAppButton'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'A1 Real Estate Agency | Dar es Salaam & Zanzibar',
    template: '%s | A1 Real Estate Agency',
  },
  description:
    'Find warehouses, land, commercial and residential properties for rent and sale in Dar es Salaam and Zanzibar. A1 Real Estate, your trusted Tanzania property partner.',
  keywords: [
    'real estate Tanzania',
    'property Dar es Salaam',
    'warehouse for rent Dar es Salaam',
    'land for sale Tanzania',
    'Zanzibar property',
    'industrial property Tanzania',
    'A1 Real Estate',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://a1realestate.co.tz',
    siteName: 'A1 Real Estate Agency',
    title: 'A1 Real Estate Agency | Dar es Salaam & Zanzibar',
    description:
      'Find warehouses, land, commercial and residential properties for rent and sale in Dar es Salaam and Zanzibar.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'A1 Real Estate Agency',
    description: 'Warehouses, Land & Properties in Dar es Salaam & Zanzibar',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-background min-h-screen flex flex-col`}>
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  )
}
