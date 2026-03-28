'use client'

import { useState } from 'react'
import { Phone, Mail, MapPin, MessageCircle, Clock, Send } from 'lucide-react'

const agents = [
  {
    name: 'Ali Satchu',
    role: 'Cofounder & Principal Agent',
    phone: '+255 742 694 998',
    whatsapp: '255742694998',
    email: 'ali@a1realestate.co.tz',
    speciality: 'Warehouses, Industrial & Commercial',
  },
  {
    name: 'Komail Dharamsi',
    role: 'Cofounder & Principal Agent',
    phone: '+255 778 123 456',
    whatsapp: '255778123456',
    email: 'komail@a1realestate.co.tz',
    speciality: 'Zanzibar & Land Investments',
  },
]

const interestLabels: Record<string, string> = {
  'warehouse-rent': 'Warehouse for Rent',
  'warehouse-sale': 'Warehouse for Sale',
  'land-sale': 'Land for Sale',
  'commercial': 'Commercial Property',
  'residential': 'Residential / Villa',
  'zanzibar': 'Zanzibar Property',
  'other': 'General Enquiry',
}

export default function ContactPage() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [interest, setInterest] = useState('')
  const [message, setMessage] = useState('')

  function buildWhatsAppMessage() {
    const lines = [
      `Hi, I found A1 Real Estate online and would like to enquire about a property.`,
      ``,
      `*Name:* ${name}`,
      phone ? `*Phone:* ${phone}` : null,
      email ? `*Email:* ${email}` : null,
      interest ? `*Looking for:* ${interestLabels[interest] ?? interest}` : null,
      message ? `*Message:* ${message}` : null,
    ].filter(Boolean).join('\n')
    return encodeURIComponent(lines)
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const msg = buildWhatsAppMessage()
    window.open(`https://wa.me/255742694998?text=${msg}`, '_blank')
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-navy py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-3">
            Get in touch
          </p>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
            Contact Us
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl">
            Fill in your details and we'll send your message straight to our WhatsApp so we can get back to you fast.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: WhatsApp-powered form */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#25D366] rounded-xl flex items-center justify-center">
                <MessageCircle size={20} className="text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-black text-navy">Send an Enquiry</h2>
                <p className="text-xs text-text-muted">Goes directly to our WhatsApp</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-navy mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-navy mb-1.5">
                    Phone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder="+255 7XX XXX XXX"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-navy mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent bg-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-navy mb-1.5">
                  What are you looking for?
                </label>
                <select
                  value={interest}
                  onChange={e => setInterest(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent bg-white cursor-pointer"
                >
                  <option value="">Select a category</option>
                  <option value="warehouse-rent">Warehouse for Rent</option>
                  <option value="warehouse-sale">Warehouse for Sale</option>
                  <option value="land-sale">Land for Sale</option>
                  <option value="commercial">Commercial Property</option>
                  <option value="residential">Residential / Villa</option>
                  <option value="zanzibar">Zanzibar Property</option>
                  <option value="other">General Enquiry</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-navy mb-1.5">
                  Message
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  placeholder="Tell us what you need — size, budget, location preference..."
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent bg-white resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#25D366] hover:bg-[#20b858] text-white font-bold py-4 rounded-xl transition-colors flex items-center justify-center gap-2 text-base shadow-md"
              >
                <Send size={18} />
                Send via WhatsApp
              </button>
              <p className="text-xs text-text-muted text-center">
                Tapping the button opens WhatsApp with your message pre-filled. We reply fast.
              </p>
            </form>
          </div>

          {/* Right: Contact Info */}
          <div className="space-y-6">
            {/* Agent Cards */}
            <div>
              <h2 className="text-2xl font-black text-navy mb-4">Talk Directly to an Agent</h2>
              <div className="space-y-4">
                {agents.map((agent) => (
                  <div
                    key={agent.name}
                    className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-md transition-shadow"
                  >
                    <div className="mb-3">
                      <p className="font-bold text-navy">{agent.name}</p>
                      <p className="text-gold text-sm font-medium">{agent.role}</p>
                      <p className="text-text-muted text-xs mt-0.5">{agent.speciality}</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <a
                        href={`https://wa.me/${agent.whatsapp}?text=Hi%20${encodeURIComponent(agent.name.split(' ')[0])}%2C%20I%20found%20A1%20Real%20Estate%20online%20and%20would%20like%20to%20enquire%20about%20a%20property.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 bg-[#25D366] hover:bg-[#20b858] text-white font-semibold px-4 py-2.5 rounded-xl text-sm transition-colors flex-1 justify-center"
                      >
                        <MessageCircle size={16} />
                        WhatsApp {agent.name.split(' ')[0]}
                      </a>
                      <a
                        href={`tel:${agent.phone.replace(/\s/g, '')}`}
                        className="flex items-center gap-2 bg-navy hover:bg-navy-light text-white font-semibold px-4 py-2.5 rounded-xl text-sm transition-colors flex-1 justify-center"
                      >
                        <Phone size={16} />
                        {agent.phone}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Office Info */}
            <div className="bg-white rounded-2xl border border-gray-100 p-5 space-y-3">
              <h3 className="font-bold text-navy">Office</h3>
              <div className="flex items-center gap-3 text-sm">
                <MapPin size={16} className="text-gold shrink-0" />
                <span className="text-text-muted">Dar es Salaam, Tanzania</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail size={16} className="text-gold shrink-0" />
                <a href="mailto:info@a1realestate.co.tz" className="text-text-muted hover:text-navy transition-colors">
                  info@a1realestate.co.tz
                </a>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <Clock size={16} className="text-gold mt-0.5 shrink-0" />
                <div className="text-text-muted">
                  <p>Mon–Fri: 8:00 AM – 6:00 PM EAT</p>
                  <p>Sat–Sun: 9:00 AM – 4:00 PM EAT</p>
                </div>
              </div>
            </div>

            {/* Map Card */}
            <a
              href="https://maps.google.com/?q=Dar+es+Salaam+Tanzania"
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md transition-shadow group"
            >
              <div className="relative h-44 bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: 'linear-gradient(#93c5fd 1px, transparent 1px), linear-gradient(90deg, #93c5fd 1px, transparent 1px)',
                    backgroundSize: '32px 32px',
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-30">
                  <div className="w-full h-0.5 bg-blue-300 absolute" style={{ top: '40%' }} />
                  <div className="w-full h-0.5 bg-blue-300 absolute" style={{ top: '65%' }} />
                  <div className="h-full w-0.5 bg-blue-300 absolute" style={{ left: '35%' }} />
                  <div className="h-full w-0.5 bg-blue-300 absolute" style={{ left: '70%' }} />
                </div>
                <div className="relative flex flex-col items-center gap-2 z-10">
                  <div className="w-12 h-12 bg-navy rounded-full flex items-center justify-center shadow-lg ring-4 ring-white group-hover:scale-110 transition-transform">
                    <MapPin size={22} className="text-gold" fill="#C9A84C" />
                  </div>
                  <div className="bg-white px-3 py-1.5 rounded-full shadow text-xs font-semibold text-navy">
                    Dar es Salaam, Tanzania
                  </div>
                </div>
              </div>
              <div className="px-5 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-semibold text-navy">
                  <MapPin size={14} className="text-gold" />
                  Open in Google Maps
                </div>
                <span className="text-xs text-text-muted group-hover:text-navy transition-colors">Opens in new tab →</span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
