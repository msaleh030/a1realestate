import Link from 'next/link'
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-navy text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gold rounded-lg flex items-center justify-center font-black text-navy text-lg">
                A1
              </div>
              <div>
                <p className="text-white font-bold text-lg leading-tight">A1 Real Estate</p>
                <p className="text-gold text-xs font-medium">Agency</p>
              </div>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-5">
              Dar es Salaam's trusted real estate partner for industrial, commercial,
              residential, and Zanzibar properties since 2014.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 bg-white/10 hover:bg-gold hover:text-navy text-gray-400 rounded-lg flex items-center justify-center transition-colors"
              >
                <Facebook size={16} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 bg-white/10 hover:bg-gold hover:text-navy text-gray-400 rounded-lg flex items-center justify-center transition-colors"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 bg-white/10 hover:bg-gold hover:text-navy text-gray-400 rounded-lg flex items-center justify-center transition-colors"
              >
                <Linkedin size={16} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Navigation
            </h3>
            <ul className="space-y-2">
              {[
                { href: '/', label: 'Home' },
                { href: '/properties', label: 'All Properties' },
                { href: '/properties?listingType=rent', label: 'Properties for Rent' },
                { href: '/properties?listingType=sale', label: 'Properties for Sale' },
                { href: '/about', label: 'About Us' },
                { href: '/contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Property Types */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Property Types
            </h3>
            <ul className="space-y-2">
              {[
                { href: '/properties?type=warehouse', label: 'Warehouses' },
                { href: '/properties?type=land', label: 'Land & Plots' },
                { href: '/properties?type=commercial', label: 'Commercial' },
                { href: '/properties?type=residential', label: 'Residential' },
                { href: '/properties?area=zanzibar', label: 'Zanzibar Properties' },
                { href: '/properties?type=yard', label: 'Open Yards' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-gold mt-0.5 shrink-0" />
                <span className="text-sm">Dar es Salaam, Tanzania</span>
              </li>
              <li>
                <a
                  href="tel:+255742694998"
                  className="flex items-center gap-3 text-sm hover:text-gold transition-colors"
                >
                  <Phone size={16} className="text-gold shrink-0" />
                  +255 742 694 998 (Ali)
                </a>
              </li>
              <li>
                <a
                  href="tel:+255778123456"
                  className="flex items-center gap-3 text-sm hover:text-gold transition-colors"
                >
                  <Phone size={16} className="text-gold shrink-0" />
                  +255 778 123 456 (Komail)
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@a1realestate.co.tz"
                  className="flex items-center gap-3 text-sm hover:text-gold transition-colors"
                >
                  <Mail size={16} className="text-gold shrink-0" />
                  info@a1realestate.co.tz
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} A1 Real Estate Agency. All rights reserved.
          </p>
          <p className="text-xs text-gray-500">
            Dar es Salaam · Zanzibar · Tanzania
          </p>
        </div>
      </div>
    </footer>
  )
}
