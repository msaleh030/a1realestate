import Link from 'next/link'
import { MessageCircle, Mail, Phone } from 'lucide-react'

export default function CTASection() {
  return (
    <section className="py-20 bg-navy relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 25% 25%, #C9A84C 0%, transparent 50%), radial-gradient(circle at 75% 75%, #C9A84C 0%, transparent 50%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-3">
          Ready to get started?
        </p>
        <h2 className="text-3xl md:text-5xl font-black text-white mb-6 leading-tight">
          Find Your Next Property<br />
          <span className="text-gold">in Tanzania</span>
        </h2>
        <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
          Whether you're looking to lease a warehouse, buy land, or invest in
          Zanzibar, our agents Ali and Komail are ready to help.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <a
            href="https://wa.me/255742694998?text=Hello%2C%20I%20am%20interested%20in%20a%20property."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-[#25D366] hover:bg-[#20b858] text-white font-bold px-7 py-4 rounded-xl transition-colors shadow-lg text-base w-full sm:w-auto justify-center"
          >
            <MessageCircle size={20} />
            Chat on WhatsApp
          </a>
          <a
            href="mailto:info@a1realestate.co.tz"
            className="flex items-center gap-3 bg-gold hover:bg-gold-dark text-navy font-bold px-7 py-4 rounded-xl transition-colors shadow-lg text-base w-full sm:w-auto justify-center"
          >
            <Mail size={20} />
            Send an Email
          </a>
          <Link
            href="/properties"
            className="flex items-center gap-3 border-2 border-white/30 hover:border-gold text-white hover:text-gold font-bold px-7 py-4 rounded-xl transition-colors text-base w-full sm:w-auto justify-center"
          >
            Browse All Properties
          </Link>
        </div>

        {/* Direct contacts */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto">
          <a
            href="tel:+255742694998"
            className="flex items-center gap-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white px-5 py-4 rounded-xl transition-colors"
          >
            <Phone size={18} className="text-gold shrink-0" />
            <div className="text-left">
              <p className="font-semibold text-sm">Ali Satchu</p>
              <p className="text-xs text-gray-300">+255 742 694 998</p>
            </div>
          </a>
          <a
            href="tel:+255778123456"
            className="flex items-center gap-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white px-5 py-4 rounded-xl transition-colors"
          >
            <Phone size={18} className="text-gold shrink-0" />
            <div className="text-left">
              <p className="font-semibold text-sm">Komail Dharamsi</p>
              <p className="text-xs text-gray-300">+255 778 123 456</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
