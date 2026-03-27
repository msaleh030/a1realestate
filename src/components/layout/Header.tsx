"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Phone, Mail } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/properties", label: "Properties" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-navy-500 shadow-lg">
      {/* Top bar */}
      <div className="hidden md:block bg-navy-600 border-b border-navy-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex justify-end gap-6 text-xs text-gray-300">
          <a
            href="tel:+255742694998"
            className="flex items-center gap-1.5 hover:text-gold-400 transition-colors"
          >
            <Phone size={12} />
            Ali: +255 742 694 998
          </a>
          <a
            href="tel:+255784566245"
            className="flex items-center gap-1.5 hover:text-gold-400 transition-colors"
          >
            <Phone size={12} />
            Komail: +255 784 566 245
          </a>
          <a
            href="mailto:A1realestatetz@gmail.com"
            className="flex items-center gap-1.5 hover:text-gold-400 transition-colors"
          >
            <Mail size={12} />
            A1realestatetz@gmail.com
          </a>
        </div>
      </div>

      {/* Main nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded bg-gold-400 flex items-center justify-center font-display font-bold text-navy-500 text-lg group-hover:bg-gold-300 transition-colors">
              A1
            </div>
            <div className="hidden sm:block">
              <div className="text-white font-display font-bold text-lg leading-tight">
                A1 Real Estate
              </div>
              <div className="text-gold-400 text-xs tracking-widest uppercase">
                Agency · Tanzania
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-300 hover:text-white hover:bg-navy-400 px-4 py-2 rounded-lg text-sm font-medium transition-all"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="ml-4 btn-primary text-sm py-2 px-5"
            >
              Enquire Now
            </Link>
          </nav>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-navy-600 border-t border-navy-400 px-4 pb-4">
          <nav className="flex flex-col gap-1 pt-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-gray-300 hover:text-white px-3 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 pt-3 border-t border-navy-400 space-y-2 text-xs text-gray-400">
              <a
                href="tel:+255742694998"
                className="flex items-center gap-2"
              >
                <Phone size={12} /> +255 742 694 998
              </a>
              <a
                href="mailto:A1realestatetz@gmail.com"
                className="flex items-center gap-2"
              >
                <Mail size={12} /> A1realestatetz@gmail.com
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
