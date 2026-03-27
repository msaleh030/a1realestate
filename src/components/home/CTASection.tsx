import { Phone, Mail, MessageCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function CTASection() {
  return (
    <section className="py-20 bg-hero-pattern relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C9A84C' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 bg-gold-400/10 border border-gold-400/30 text-gold-300 text-sm font-medium px-4 py-2 rounded-full mb-6">
          Ready to find your property?
        </div>

        <h2 className="font-display font-bold text-white text-3xl sm:text-4xl md:text-5xl mb-5">
          Let&#39;s Find Your Next
          <span className="text-gold-400"> Investment</span>
        </h2>

        <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto">
          Our team is ready to help you navigate Tanzania's real estate market.
          Contact us today for viewings, pricing details, and professional advice.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <a
            href="https://wa.me/255742694998?text=Hello%20A1%20Real%20Estate%2C%20I%20am%20interested%20in%20a%20property."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold px-6 py-3 rounded-xl transition-all shadow-lg hover:shadow-green-500/30"
          >
            <MessageCircle size={18} />
            WhatsApp Us Now
          </a>
          <a
            href="tel:+255742694998"
            className="btn-primary"
          >
            <Phone size={18} />
            Call Ali Satchu
          </a>
          <a
            href="mailto:A1realestatetz@gmail.com"
            className="btn-outline-white"
          >
            <Mail size={18} />
            Send an Email
          </a>
        </div>

        <Link
          href="/properties"
          className="inline-flex items-center gap-2 text-gray-300 hover:text-gold-400 text-sm font-medium transition-colors"
        >
          Browse all 18+ listings
          <ArrowRight size={15} />
        </Link>
      </div>
    </section>
  );
}
