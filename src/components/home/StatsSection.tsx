import { Building2, MapPin, Clock, Users } from 'lucide-react'

const stats = [
  {
    icon: Building2,
    value: '18+',
    label: 'Active Properties',
    description: 'Warehouses, land, commercial & residential',
  },
  {
    icon: MapPin,
    value: '2',
    label: 'Cities Covered',
    description: 'Dar es Salaam & Zanzibar',
  },
  {
    icon: Clock,
    value: '10+',
    label: 'Years Experience',
    description: 'Trusted Tanzania real estate experts',
  },
  {
    icon: Users,
    value: '100+',
    label: 'Happy Clients',
    description: 'Local and international businesses',
  },
]

export default function StatsSection() {
  return (
    <section className="bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center text-center gap-3"
            >
              <div className="w-14 h-14 bg-gold-light rounded-2xl flex items-center justify-center">
                <stat.icon size={26} className="text-gold" />
              </div>
              <div>
                <p className="text-4xl font-black text-navy">{stat.value}</p>
                <p className="font-semibold text-navy mt-0.5">{stat.label}</p>
                <p className="text-text-muted text-sm mt-1">{stat.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
