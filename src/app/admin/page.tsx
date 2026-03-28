'use client'

import { useState } from 'react'
import { Copy, Check, RefreshCw, Info } from 'lucide-react'

const EMPTY = {
  title: '',
  location: '',
  area: 'dar-es-salaam',
  type: 'warehouse',
  listingType: 'rent',
  size: '',
  price: '',
  currency: 'USD',
  priceUnit: 'per_sqm',
  description: '',
  features: '',
  featured: false,
  availableFrom: '',
  vatIncluded: '',
  unitsAvailable: '',
  imageUrl: '',
}

function slugify(str: string) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 60)
}

export default function AdminPage() {
  const [form, setForm] = useState<typeof EMPTY>(EMPTY)
  const [copied, setCopied] = useState(false)

  function set(key: keyof typeof EMPTY, value: string | boolean) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  function generateId() {
    return slugify(form.title) || 'new-property'
  }

  function generateCode() {
    const features = form.features
      .split('\n')
      .map((f) => f.trim())
      .filter(Boolean)
      .map((f) => `    '${f}',`)
      .join('\n')

    const id = generateId()

    const lines = [
      `  {`,
      `    id: '${id}',`,
      `    title: '${form.title}',`,
      `    location: '${form.location}',`,
      `    area: '${form.area}',`,
      `    type: '${form.type}',`,
      `    listingType: '${form.listingType}',`,
      `    size: ${form.size || 0},`,
      `    price: ${form.price || 0},`,
      `    currency: '${form.currency}',`,
      `    priceUnit: '${form.priceUnit}',`,
      `    description:`,
      `      '${form.description.replace(/'/g, "\\'")}',`,
      `    features: [`,
      features,
      `    ],`,
      `    featured: ${form.featured},`,
      form.availableFrom ? `    availableFrom: '${form.availableFrom}',` : null,
      form.vatIncluded === 'false' ? `    vatIncluded: false,` : null,
      form.unitsAvailable ? `    unitsAvailable: ${form.unitsAvailable},` : null,
      form.imageUrl ? `    imageUrl: '${form.imageUrl}',` : null,
      `  },`,
    ].filter((l) => l !== null).join('\n')

    return lines
  }

  async function copyCode() {
    await navigator.clipboard.writeText(generateCode())
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  function reset() {
    setForm(EMPTY)
  }

  const fieldClass =
    'w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent bg-white'
  const labelClass = 'block text-sm font-semibold text-navy mb-1.5'

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-navy py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-2">
            Staff only
          </p>
          <h1 className="text-3xl font-black text-white">Add a New Property</h1>
          <p className="text-gray-300 text-sm mt-2">
            Fill in the form, then copy the generated code and paste it into{' '}
            <code className="bg-white/10 px-1.5 py-0.5 rounded text-gold">
              src/data/properties.ts
            </code>
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form */}
          <div className="space-y-5">
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3 text-sm">
              <Info size={16} className="text-amber-600 shrink-0 mt-0.5" />
              <p className="text-amber-800">
                This page generates the property entry code. After copying, paste it into the
                properties array in <strong>src/data/properties.ts</strong> then redeploy the site.
              </p>
            </div>

            <div>
              <label className={labelClass}>Property Title *</label>
              <input
                className={fieldClass}
                value={form.title}
                onChange={(e) => set('title', e.target.value)}
                placeholder="e.g. Mandela Road Warehouse 1,200 SQM"
              />
              {form.title && (
                <p className="text-xs text-text-muted mt-1">ID: {generateId()}</p>
              )}
            </div>

            <div>
              <label className={labelClass}>Location *</label>
              <input
                className={fieldClass}
                value={form.location}
                onChange={(e) => set('location', e.target.value)}
                placeholder="e.g. Mandela Road, Dar es Salaam"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Area</label>
                <select className={fieldClass} value={form.area} onChange={(e) => set('area', e.target.value)}>
                  <option value="dar-es-salaam">Dar es Salaam</option>
                  <option value="zanzibar">Zanzibar</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Property Type</label>
                <select className={fieldClass} value={form.type} onChange={(e) => set('type', e.target.value)}>
                  <option value="warehouse">Warehouse</option>
                  <option value="land">Land</option>
                  <option value="residential">Residential</option>
                  <option value="commercial">Commercial</option>
                  <option value="yard">Open Yard</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Listing Type</label>
                <select className={fieldClass} value={form.listingType} onChange={(e) => set('listingType', e.target.value)}>
                  <option value="rent">For Rent</option>
                  <option value="sale">For Sale</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Size (SQM)</label>
                <input
                  className={fieldClass}
                  type="number"
                  value={form.size}
                  onChange={(e) => set('size', e.target.value)}
                  placeholder="0 if N/A"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className={labelClass}>Price</label>
                <input
                  className={fieldClass}
                  type="number"
                  value={form.price}
                  onChange={(e) => set('price', e.target.value)}
                  placeholder="e.g. 5"
                />
              </div>
              <div>
                <label className={labelClass}>Currency</label>
                <select className={fieldClass} value={form.currency} onChange={(e) => set('currency', e.target.value)}>
                  <option value="USD">USD</option>
                  <option value="TZS">TZS</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Price Unit</label>
                <select className={fieldClass} value={form.priceUnit} onChange={(e) => set('priceUnit', e.target.value)}>
                  <option value="per_sqm">Per SQM</option>
                  <option value="per_month">Per Month</option>
                  <option value="total">Total Price</option>
                </select>
              </div>
            </div>

            <div>
              <label className={labelClass}>Description *</label>
              <textarea
                className={fieldClass}
                rows={4}
                value={form.description}
                onChange={(e) => set('description', e.target.value)}
                placeholder="Describe the property in plain, clear language..."
              />
            </div>

            <div>
              <label className={labelClass}>Features (one per line)</label>
              <textarea
                className={fieldClass}
                rows={5}
                value={form.features}
                onChange={(e) => set('features', e.target.value)}
                placeholder={`Close to port\nLoading dock\nThree-phase power\nSecurity fencing`}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Available From</label>
                <input
                  className={fieldClass}
                  value={form.availableFrom}
                  onChange={(e) => set('availableFrom', e.target.value)}
                  placeholder="e.g. June 2025"
                />
              </div>
              <div>
                <label className={labelClass}>Units Available</label>
                <input
                  className={fieldClass}
                  type="number"
                  value={form.unitsAvailable}
                  onChange={(e) => set('unitsAvailable', e.target.value)}
                  placeholder="Leave blank if 1"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>VAT</label>
                <select className={fieldClass} value={form.vatIncluded} onChange={(e) => set('vatIncluded', e.target.value)}>
                  <option value="">Not applicable</option>
                  <option value="false">+ VAT (not included)</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Featured listing?</label>
                <select
                  className={fieldClass}
                  value={form.featured ? 'true' : 'false'}
                  onChange={(e) => set('featured', e.target.value === 'true')}
                >
                  <option value="false">No</option>
                  <option value="true">Yes</option>
                </select>
              </div>
            </div>

            <div>
              <label className={labelClass}>Image URL (optional)</label>
              <input
                className={fieldClass}
                value={form.imageUrl}
                onChange={(e) => set('imageUrl', e.target.value)}
                placeholder="https://images.unsplash.com/..."
              />
            </div>
          </div>

          {/* Generated Code Preview */}
          <div className="lg:sticky lg:top-24 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-navy">Generated Code</h2>
              <div className="flex gap-2">
                <button
                  onClick={reset}
                  className="flex items-center gap-1.5 text-xs text-text-muted hover:text-navy border border-gray-200 px-3 py-1.5 rounded-lg transition-colors"
                >
                  <RefreshCw size={13} />
                  Reset
                </button>
                <button
                  onClick={copyCode}
                  className="flex items-center gap-1.5 text-xs font-semibold bg-navy hover:bg-navy-light text-white px-4 py-1.5 rounded-lg transition-colors"
                >
                  {copied ? <Check size={13} /> : <Copy size={13} />}
                  {copied ? 'Copied!' : 'Copy Code'}
                </button>
              </div>
            </div>
            <pre className="bg-navy text-green-300 text-xs p-5 rounded-2xl overflow-auto max-h-[600px] leading-relaxed whitespace-pre-wrap break-words">
              {generateCode()}
            </pre>
            <p className="text-xs text-text-muted">
              Copy the code above and paste it inside the <code className="bg-gray-100 px-1 rounded">properties</code> array
              in <code className="bg-gray-100 px-1 rounded">src/data/properties.ts</code>, then redeploy.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
