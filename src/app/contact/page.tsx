import { Metadata } from "next";
import { Phone, Mail, MessageCircle, MapPin, Clock } from "lucide-react";
import { agents, companyEmail } from "@/data/properties";

export const metadata: Metadata = {
  title: "Contact A1 Real Estate Agency",
  description:
    "Get in touch with A1 Real Estate Agency. Call, WhatsApp or email Ali Satchu or Komail Dharamsi for property viewings and enquiries.",
};

export default function ContactPage() {
  const mailtoBody = encodeURIComponent(
    "Hello A1 Real Estate,\n\nI am interested in a property and would like more information.\n\nProperty of interest:\nName:\nPhone:\n\nThank you."
  );

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="bg-hero-pattern py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display font-bold text-white text-4xl md:text-5xl mb-4">
            Get In Touch
          </h1>
          <p className="text-gray-300 text-lg max-w-xl mx-auto">
            Reach out to our team for property viewings, pricing enquiries, or
            professional real estate advice.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left: Contact details */}
          <div className="space-y-6">
            <div>
              <h2 className="section-title mb-2">Contact Our Agents</h2>
              <p className="text-gray-500 text-sm">
                Our team is available to assist with all property enquiries and
                to arrange viewings.
              </p>
            </div>

            {/* Agent cards */}
            {agents.map((agent) => (
              <div
                key={agent.name}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
              >
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-12 h-12 rounded-xl bg-navy-500 flex items-center justify-center shrink-0">
                    <span className="text-gold-400 font-display font-bold text-sm">
                      {agent.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                  <div>
                    <div className="font-display font-bold text-navy-500">
                      {agent.name}
                    </div>
                    <div className="text-gold-500 text-xs font-medium">
                      Real Estate Agent – A1 Agency
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={`tel:${agent.phone}`}
                    className="flex items-center gap-2 bg-navy-500 hover:bg-navy-400 text-white py-2.5 px-4 rounded-xl text-sm transition-colors"
                  >
                    <Phone size={14} />
                    Call
                  </a>
                  <a
                    href={`https://wa.me/${agent.whatsapp}?text=Hello%20A1%20Real%20Estate%2C%20I%20would%20like%20to%20enquire%20about%20a%20property.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white py-2.5 px-4 rounded-xl text-sm transition-colors"
                  >
                    <MessageCircle size={14} />
                    WhatsApp
                  </a>
                </div>
                <div className="mt-3 text-xs text-gray-400 text-center">
                  {agent.phone}
                </div>
              </div>
            ))}

            {/* Info boxes */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 text-center">
                <Mail size={20} className="text-gold-400 mx-auto mb-2" />
                <div className="text-xs font-semibold text-navy-500 mb-0.5">
                  Email
                </div>
                <a
                  href={`mailto:${companyEmail}`}
                  className="text-xs text-gray-500 hover:text-navy-500 transition-colors break-all"
                >
                  {companyEmail}
                </a>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 text-center">
                <MapPin size={20} className="text-gold-400 mx-auto mb-2" />
                <div className="text-xs font-semibold text-navy-500 mb-0.5">
                  Locations
                </div>
                <div className="text-xs text-gray-500">
                  Dar es Salaam & Zanzibar
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 text-center">
                <Clock size={20} className="text-gold-400 mx-auto mb-2" />
                <div className="text-xs font-semibold text-navy-500 mb-0.5">
                  Availability
                </div>
                <div className="text-xs text-gray-500">
                  Mon–Sat, 8am–6pm EAT
                </div>
              </div>
            </div>
          </div>

          {/* Right: Enquiry form */}
          <div>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
              <h2 className="font-display font-bold text-navy-500 text-xl mb-2">
                Send an Enquiry
              </h2>
              <p className="text-gray-500 text-sm mb-6">
                Fill in the form below and we will get back to you promptly.
              </p>

              <form
                action={`mailto:${companyEmail}`}
                method="get"
                encType="text/plain"
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-navy-500 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Your full name"
                      className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400 bg-gray-50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-navy-500 mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="+255 ..."
                      className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400 bg-gray-50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-navy-500 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="your@email.com"
                    className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400 bg-gray-50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-navy-500 mb-1.5">
                    Property Interest
                  </label>
                  <select
                    name="interest"
                    className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400 bg-gray-50"
                  >
                    <option value="">Select type...</option>
                    <option value="warehouse-rent">Warehouse (Rent)</option>
                    <option value="warehouse-sale">Warehouse (Purchase)</option>
                    <option value="land-sale">Industrial Land</option>
                    <option value="commercial">Commercial Space</option>
                    <option value="residential">Residential / Villa</option>
                    <option value="zanzibar">Zanzibar Property</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-navy-500 mb-1.5">
                    Message *
                  </label>
                  <textarea
                    name="body"
                    required
                    rows={4}
                    placeholder="Tell us what you're looking for — size, location, budget, intended use..."
                    className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400 bg-gray-50 resize-none"
                    defaultValue={decodeURIComponent(mailtoBody)}
                  />
                </div>

                <button type="submit" className="btn-primary w-full justify-center py-3.5">
                  <Mail size={16} />
                  Send Enquiry
                </button>

                <p className="text-xs text-gray-400 text-center">
                  Or{" "}
                  <a
                    href="https://wa.me/255742694998"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#25D366] hover:underline"
                  >
                    message us on WhatsApp
                  </a>{" "}
                  for a faster response.
                </p>
              </form>
            </div>

            {/* Map placeholder */}
            <div className="mt-5 bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
              <div className="bg-gray-100 h-52 flex items-center justify-center">
                <div className="text-center text-gray-400">
                  <MapPin size={32} className="mx-auto mb-2" />
                  <div className="font-medium text-sm">Dar es Salaam, Tanzania</div>
                  <div className="text-xs mt-1">
                    Properties across DSM &amp; Zanzibar
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
