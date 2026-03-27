import Link from "next/link";
import { Warehouse, TreePine, Building, Home, Square, Palmtree } from "lucide-react";

const types = [
  {
    icon: Warehouse,
    label: "Warehouses",
    description: "Industrial storage & logistics",
    href: "/properties?type=warehouse",
    count: 8,
    color: "bg-blue-50 text-blue-600 border-blue-100",
  },
  {
    icon: TreePine,
    label: "Industrial Land",
    description: "Prime plots for development",
    href: "/properties?type=land",
    count: 5,
    color: "bg-emerald-50 text-emerald-600 border-emerald-100",
  },
  {
    icon: Building,
    label: "Commercial",
    description: "Offices, compounds & yards",
    href: "/properties?type=commercial",
    count: 2,
    color: "bg-purple-50 text-purple-600 border-purple-100",
  },
  {
    icon: Home,
    label: "Residential",
    description: "Villas & luxury living",
    href: "/properties?type=residential",
    count: 2,
    color: "bg-rose-50 text-rose-600 border-rose-100",
  },
  {
    icon: Square,
    label: "Open Yards",
    description: "Container & outdoor storage",
    href: "/properties?type=yard",
    count: 1,
    color: "bg-amber-50 text-amber-600 border-amber-100",
  },
  {
    icon: Palmtree,
    label: "Zanzibar",
    description: "Beach, resort & retirement",
    href: "/properties?area=zanzibar",
    count: 3,
    color: "bg-teal-50 text-teal-600 border-teal-100",
  },
];

export default function PropertyTypesGrid() {
  return (
    <section className="py-16 bg-[#F8F7F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="section-title">Browse by Category</h2>
          <p className="section-subtitle mx-auto">
            From industrial warehouses to Zanzibar beach cliffs — find exactly
            what your business or investment needs.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {types.map(({ icon: Icon, label, description, href, count, color }) => (
            <Link
              key={href}
              href={href}
              className={`group flex flex-col items-center text-center p-5 rounded-2xl border ${color} card-hover`}
            >
              <Icon size={28} className="mb-3 transition-transform group-hover:scale-110" />
              <div className="font-semibold text-sm text-navy-500">{label}</div>
              <div className="text-xs text-gray-500 mt-1">{description}</div>
              <div className="mt-2 text-xs font-bold text-navy-400">
                {count} {count === 1 ? "listing" : "listings"}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
