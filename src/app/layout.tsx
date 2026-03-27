import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

export const metadata: Metadata = {
  title: {
    default: "A1 Real Estate Agency – Tanzania | Warehouses, Land & Commercial",
    template: "%s | A1 Real Estate Agency Tanzania",
  },
  description:
    "Tanzania's premier real estate agency. Industrial warehouses, prime land, commercial spaces & luxury residences in Dar es Salaam and Zanzibar. Contact Ali +255742694998.",
  keywords: [
    "real estate Tanzania",
    "warehouse for rent Dar es Salaam",
    "industrial land for sale Tanzania",
    "Zanzibar beach property",
    "commercial property Dar es Salaam",
    "A1 real estate",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://a1realestate.co.tz",
    siteName: "A1 Real Estate Agency Tanzania",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans">
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
