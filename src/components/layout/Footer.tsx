import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-500 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded bg-gold-400 flex items-center justify-center font-display font-bold text-navy-500 text-lg">
                A1
              </div>
              <div>
                <div className="text-white font-display font-bold text-lg leading-tight">
                  A1 Real Estate
                </div>
                <div className="text-gold-400 text-xs tracking-widest uppercase">
                  Agency · Tanzania
                </div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              Tanzania's trusted partner for industrial, commercial, and
              residential real estate in Dar es Salaam and Zanzibar.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/", label: "Home" },
                { href: "/properties", label: "All Properties" },
                { href: "/properties?type=warehouse", label: "Warehouses" },
                { href: "/properties?type=land", label: "Land & Plots" },
                { href: "/properties?area=zanzibar", label: "Zanzibar" },
                { href: "/about", label: "About Us" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-gold-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Property Types */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Property Types
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/properties?type=warehouse", label: "Warehouses" },
                { href: "/properties?type=land", label: "Industrial Land" },
                { href: "/properties?type=commercial", label: "Commercial" },
                { href: "/properties?type=residential", label: "Residential" },
                { href: "/properties?type=yard", label: "Open Yards" },
                { href: "/properties?listing=rent", label: "For Rent" },
                { href: "/properties?listing=sale", label: "For Sale" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-gold-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Contact Us
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <div className="text-gold-400 font-medium mb-0.5">
                  Ali Satchu
                </div>
                <a
                  href="tel:+255742694998"
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Phone size={13} /> +255 742 694 998
                </a>
                <a
                  href="https://wa.me/255742694998"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-gold-400 transition-colors mt-1"
                >
                  <MessageCircle size={13} /> WhatsApp
                </a>
              </li>
              <li>
                <div className="text-gold-400 font-medium mb-0.5">
                  Komail Dharamsi
                </div>
                <a
                  href="tel:+255784566245"
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Phone size={13} /> +255 784 566 245
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={13} className="shrink-0" />
                <a
                  href="mailto:A1realestatetz@gmail.com"
                  className="hover:text-white transition-colors break-all"
                >
                  A1realestatetz@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={13} className="shrink-0 mt-0.5" />
                <span>Dar es Salaam & Zanzibar, Tanzania</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-navy-400 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-gray-500">
          <span>© {year} A1 Real Estate Agency. All rights reserved.</span>
          <span>Dar es Salaam · Zanzibar · Tanzania</span>
        </div>
      </div>
    </footer>
  );
}
