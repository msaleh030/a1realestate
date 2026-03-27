import { Building2, MapPin, Users, Award } from "lucide-react";

const stats = [
  {
    icon: Building2,
    value: "18+",
    label: "Active Listings",
    sub: "Across Tanzania",
  },
  {
    icon: MapPin,
    value: "2",
    label: "Cities Covered",
    sub: "Dar es Salaam & Zanzibar",
  },
  {
    icon: Users,
    value: "100+",
    label: "Clients Served",
    sub: "Corporates, NGOs & Investors",
  },
  {
    icon: Award,
    value: "$50M+",
    label: "Properties Managed",
    sub: "Total portfolio value",
  },
];

export default function StatsSection() {
  return (
    <section className="py-14 bg-navy-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map(({ icon: Icon, value, label, sub }) => (
            <div
              key={label}
              className="flex flex-col items-center text-center gap-3"
            >
              <div className="w-12 h-12 rounded-xl bg-gold-400/10 border border-gold-400/20 flex items-center justify-center">
                <Icon size={22} className="text-gold-400" />
              </div>
              <div>
                <div className="text-3xl font-display font-bold text-white">
                  {value}
                </div>
                <div className="text-sm font-semibold text-gray-200 mt-0.5">
                  {label}
                </div>
                <div className="text-xs text-gray-400 mt-0.5">{sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
