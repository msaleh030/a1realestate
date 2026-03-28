'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Phone } from 'lucide-react'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/properties', label: 'Properties' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="bg-navy shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gold rounded-lg flex items-center justify-center font-black text-navy text-lg group-hover:bg-gold-light transition-colors">
              A1
            </div>
            <div>
              <p className="text-white font-bold text-lg leading-tight">A1 Real Estate</p>
              <p className="text-gold text-xs font-medium tracking-wide">Dar es Salaam · Zanzibar</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? 'text-gold bg-white/10'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+255742694998"
              className="flex items-center gap-2 text-gray-300 hover:text-gold transition-colors text-sm"
            >
              <Phone size={16} />
              <span>+255 742 694 998</span>
            </a>
            <Link
              href="/contact"
              className="bg-gold hover:bg-gold-dark text-navy font-semibold px-4 py-2 rounded-lg text-sm transition-colors"
            >
              List Property
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden text-gray-300 hover:text-white transition-colors p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-navy-dark border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? 'text-gold bg-white/10'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-white/10 mt-2 flex flex-col gap-2">
              <a
                href="tel:+255742694998"
                className="flex items-center gap-2 text-gray-300 hover:text-gold px-4 py-2 text-sm"
              >
                <Phone size={16} />
                +255 742 694 998
              </a>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="bg-gold text-navy font-semibold px-4 py-3 rounded-lg text-sm text-center"
              >
                List Your Property
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
