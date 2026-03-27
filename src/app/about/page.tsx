import { Metadata } from "next";
import Link from "next/link";
import {
  Phone,
  Mail,
  MessageCircle,
  Building2,
  MapPin,
  Users,
  Target,
  Award,
  CheckCircle2,
} from "lucide-react";
import { agents, companyEmail } from "@/data/properties";

export const metadata: Metadata = {
  title: "About A1 Real Estate Agency",
  description:
    "Learn about A1 Real Estate Agency — Tanzania's trusted partner for industrial, commercial, and residential real estate in Dar es Salaam and Zanzibar.",
};

const focusAreas = [
  {
    icon: Building2,
    title: "Industrial & Warehousing",
    desc: "Prime warehouses on Kurasini, Mandela Road, Nyerere Road, and Sokota for rent or sale.",
  },
  {
    icon: MapPin,
    title: "Industrial Land & Plots",
    desc: "Large titled plots ideal for ICD, factories, logistics hubs, and industrial parks.",
  },
  {
    icon: Users,
    title: "Commercial Spaces",
    desc: "Offices, compounds, and mixed-use commercial properties across Dar es Salaam.",
  },
  {
    icon: Target,
    title: "Zanzibar & Coastal",
    desc: "Exclusive beach cliff properties, resort land, and premium investment opportunities in Zanzibar.",
  },
];

const values = [
  "Transparent pricing with no hidden fees",
  "Deep knowledge of the Tanzanian real estate market",
  "Full support from enquiry to handover",
  "Strong relationships with landowners and developers",
  "Trusted by embassies, NGOs, and multinationals",
  "Properties across Dar es Salaam and Zanzibar",
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="bg-hero-pattern py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-gold-400/10 border border-gold-400/30 text-gold-300 text-sm font-medium px-4 py-2 rounded-full mb-6">
            <Award size={14} />
            About A1 Real Estate Agency
          </div>
          <h1 className="font-display font-bold text-white text-4xl md:text-5xl mb-5">
            Tanzania&apos;s Trusted Real Estate Partner
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            A1 Real Estate Agency bridges the gap between serious property
            seekers and the best industrial, commercial, and residential
            opportunities across Tanzania.
          </p>
        </div>
      </div>

      {/* Mission */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="section-title mb-4">Who We Are</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                A1 Real Estate Agency is a Dar es Salaam-based real estate firm
                with a strong presence in Tanzania&apos;s industrial and
                commercial property market. We specialise in connecting
                businesses, investors, and individuals with the right properties
                — whether they are looking for logistics warehouses near the
                port, prime industrial land on Mandela Road, luxury villas in
                Oyster Bay, or exclusive beach investments in Zanzibar.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                With deep market knowledge and an extensive portfolio, our team
                offers personalised service and real expertise — helping clients
                make confident real estate decisions across the full spectrum of
                Tanzania&apos;s property landscape.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: "18+", label: "Active Listings" },
                  { value: "2", label: "Cities" },
                  { value: "100+", label: "Clients Served" },
                  { value: "$50M+", label: "Portfolio Value" },
                ].map(({ value, label }) => (
                  <div
                    key={label}
                    className="bg-[#F8F7F4] rounded-xl p-4 text-center"
                  >
                    <div className="text-2xl font-display font-bold text-navy-500">
                      {value}
                    </div>
                    <div className="text-xs text-gray-500 mt-0.5">{label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {focusAreas.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="flex gap-4 bg-[#F8F7F4] rounded-xl p-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-gold-100 flex items-center justify-center shrink-0">
                    <Icon size={20} className="text-gold-500" />
                  </div>
                  <div>
                    <div className="font-semibold text-navy-500 text-sm mb-0.5">
                      {title}
                    </div>
                    <div className="text-xs text-gray-500">{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-[#F8F7F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="section-title">Why Choose A1?</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {values.map((v) => (
              <div key={v} className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm">
                <CheckCircle2
                  size={18}
                  className="text-gold-400 shrink-0 mt-0.5"
                />
                <span className="text-sm text-gray-600">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="section-title">Our Team</h2>
            <p className="section-subtitle mx-auto">
              Get in touch directly with our agents for viewings, pricing, and
              expert advice.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {agents.map((agent) => (
              <div
                key={agent.name}
                className="bg-[#F8F7F4] rounded-2xl p-6 text-center shadow-sm"
              >
                <div className="w-16 h-16 rounded-full bg-navy-500 flex items-center justify-center mx-auto mb-4">
                  <span className="text-gold-400 font-display font-bold text-xl">
                    {agent.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                </div>
                <h3 className="font-display font-bold text-navy-500 text-lg mb-1">
                  {agent.name}
                </h3>
                <div className="text-gold-500 text-sm font-medium mb-4">
                  Real Estate Agent
                </div>
                <div className="space-y-2">
                  <a
                    href={`tel:${agent.phone}`}
                    className="flex items-center justify-center gap-2 w-full bg-navy-500 hover:bg-navy-400 text-white py-2.5 rounded-xl text-sm transition-colors"
                  >
                    <Phone size={14} />
                    {agent.phone}
                  </a>
                  <a
                    href={`https://wa.me/${agent.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-[#1ebe5d] text-white py-2.5 rounded-xl text-sm transition-colors"
                  >
                    <MessageCircle size={14} />
                    WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <a
              href={`mailto:${companyEmail}`}
              className="inline-flex items-center gap-2 text-gray-500 hover:text-navy-500 text-sm transition-colors"
            >
              <Mail size={15} />
              {companyEmail}
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-navy-500 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="font-display font-bold text-white text-3xl mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-gray-300 mb-8">
            Browse our full portfolio or reach out to arrange a viewing today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/properties" className="btn-primary">
              Browse Properties
            </Link>
            <Link href="/contact" className="btn-outline-white">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
