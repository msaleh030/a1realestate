import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Phone, Mail, MessageCircle, MapPin, Award, Users, Building2, Globe } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about A1 Real Estate Agency, Dar es Salaam\'s trusted real estate partner for industrial, commercial, and Zanzibar properties since 2014.',
}

const focusAreas = [
  {
    icon: Building2,
    title: 'Industrial & Warehousing',
    description:
      'Warehouses and industrial facilities across Kurasini, Mandela Road, and Nyerere Road.',
  },
  {
    icon: MapPin,
    title: 'Land & Plots',
    description:
      'Prime land offerings from port-adjacent plots in Kurasini to large-scale industrial parcels along Mandela Road and Nyerere Road.',
  },
  {
    icon: Globe,
    title: 'Zanzibar Properties',
    description:
      'Beachfront and ocean-cliff land in Nungwi-Kidoti, great for resort development, retirement estates, and high-end investment.',
  },
  {
    icon: Users,
    title: 'Commercial & Residential',
    description:
      'Mixed-use commercial compounds, office spaces, and premium residential villas for diplomatic and corporate clients.',
  },
]

const team = [
  {
    name: 'Ali Satchu',
    role: 'Cofounder & Principal Agent',
    phone: '+255 742 694 998',
    whatsapp: '255742694998',
    email: 'ali@a1realestate.co.tz',
    bio: 'Ali has been working in Tanzania\'s real estate market for over 10 years, with a focus on industrial and commercial properties in Dar es Salaam. He knows the market well and has a wide network that helps clients find the right warehouse, land, or investment property.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
  },
  {
    name: 'Komail Dharamsi',
    role: 'Cofounder & Principal Agent',
    phone: '+255 778 123 456',
    whatsapp: '255778123456',
    email: 'komail@a1realestate.co.tz',
    bio: 'Komail focuses on Zanzibar properties and large land deals across Tanzania. He\'s worked with investors on everything from beachfront plots to industrial land, and is happy to walk you through the process from first look to closing.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div className="bg-navy py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-3">
              Who we are
            </p>
            <h1 className="text-4xl md:text-5xl font-black text-white mb-5">
              About A1 Real Estate Agency
            </h1>
            <p className="text-gray-300 text-lg leading-relaxed">
              Since 2014, A1 Real Estate has built a solid reputation for industrial,
              commercial, and investment properties in Dar es Salaam. We now cover
              Zanzibar too.
            </p>
          </div>
        </div>
      </div>

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-3">
                Our Story
              </p>
              <h2 className="text-3xl font-black text-navy mb-5">
                Connecting Investors with Tanzania's Best Properties
              </h2>
              <div className="space-y-4 text-text-muted leading-relaxed">
                <p>
                  A1 Real Estate started with a simple idea: make it easier for businesses
                  and investors to find good property in Tanzania. We began with warehouses
                  near Dar es Salaam's port and have grown from there to cover land, commercial
                  spaces, residential compounds, and Zanzibar.
                </p>
                <p>
                  Our listings range from warehouses in Kurasini, right next to the port,
                  to ocean-cliff land in Zanzibar's Nungwi-Kidoti. Buying or leasing property
                  here is a long-term commitment, and we take that seriously.
                </p>
                <p>
                  We work with local businesses, multinationals, diplomatic missions,
                  and international investors. No jargon, no runaround, just straight
                  answers and honest advice.
                </p>
              </div>
            </div>
            <div className="relative h-96 rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80"
                alt="Dar es Salaam skyline"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/40 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex gap-4">
                  {[
                    { value: '18+', label: 'Properties' },
                    { value: '10+', label: 'Years' },
                    { value: '100+', label: 'Clients' },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="bg-white/95 backdrop-blur-sm rounded-xl px-4 py-3 text-center"
                    >
                      <p className="text-2xl font-black text-navy">{stat.value}</p>
                      <p className="text-xs text-text-muted">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Focus Areas */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-3">
              What we do
            </p>
            <h2 className="text-3xl md:text-4xl font-black text-navy">Our Focus Areas</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {focusAreas.map((area) => (
              <div
                key={area.title}
                className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-gold-light rounded-xl flex items-center justify-center mb-4">
                  <area.icon size={22} className="text-gold" />
                </div>
                <h3 className="font-bold text-navy mb-2">{area.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{area.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-3">
              Our people
            </p>
            <h2 className="text-3xl md:text-4xl font-black text-navy">Meet the Team</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {team.map((member) => (
              <div
                key={member.name}
                className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="relative h-56 bg-gray-100">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <p className="text-white font-bold text-lg">{member.name}</p>
                    <p className="text-gold text-sm">{member.role}</p>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-text-muted text-sm leading-relaxed mb-4">
                    {member.bio}
                  </p>
                  <div className="flex flex-col gap-2">
                    <a
                      href={`https://wa.me/${member.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-white bg-[#25D366] hover:bg-[#20b858] px-4 py-2.5 rounded-lg transition-colors font-medium"
                    >
                      <MessageCircle size={16} />
                      WhatsApp {member.name.split(' ')[0]}
                    </a>
                    <div className="flex gap-2">
                      <a
                        href={`tel:${member.phone.replace(/\s/g, '')}`}
                        className="flex-1 flex items-center gap-2 text-sm text-navy bg-gold-light hover:bg-gold/30 px-4 py-2.5 rounded-lg transition-colors font-medium"
                      >
                        <Phone size={16} className="text-gold" />
                        {member.phone}
                      </a>
                    </div>
                    <a
                      href={`mailto:${member.email}`}
                      className="flex items-center gap-2 text-sm text-text-muted hover:text-navy px-1 py-1 transition-colors"
                    >
                      <Mail size={14} className="text-gold" />
                      {member.email}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards / Why Us */}
      <section className="py-16 bg-navy">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Award size={40} className="text-gold mx-auto mb-4" />
          <h2 className="text-2xl md:text-3xl font-black text-white mb-3">
            Why Choose A1 Real Estate?
          </h2>
          <p className="text-gray-300 mb-8 leading-relaxed">
            We know the market, we know the land, and we'll give you straight answers.
            Whether you're renting your first warehouse or buying land for development,
            we're here to help.
          </p>
          <Link href="/properties" className="btn-primary">
            Browse Our Properties
          </Link>
        </div>
      </section>
    </div>
  )
}
