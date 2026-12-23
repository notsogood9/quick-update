import React from 'react'

type Company = {
  name: string
  abbr: string
  bgClass: string
  textClass: string
  borderClass?: string
}

const COMPANIES: Company[] = [
  { name: 'IndianOil', abbr: 'IOCL', bgClass: 'bg-orange-50', textClass: 'text-blue-700', borderClass: 'border-orange-200' },
  { name: 'DMart', abbr: 'DM', bgClass: 'bg-emerald-50', textClass: 'text-emerald-700', borderClass: 'border-emerald-200' },
  { name: 'ONGC', abbr: 'ONGC', bgClass: 'bg-rose-50', textClass: 'text-rose-700', borderClass: 'border-rose-200' },
  { name: 'Larsen & Toubro', abbr: 'L&T', bgClass: 'bg-yellow-50', textClass: 'text-gray-900', borderClass: 'border-yellow-200' },
]

function LogoBadge({ company }: { company: Company }) {
  return (
    <div
      className={`group flex items-center gap-3 px-5 py-3 rounded-full border ${company.bgClass} ${company.borderClass ?? ''} shadow-sm hover:shadow-md transition-shadow duration-300`}
    >
      <div className={`h-9 w-9 rounded-full flex items-center justify-center font-bold ${company.textClass} bg-white border border-gray-200`}>{company.abbr}</div>
      <span className={`text-sm sm:text-base font-semibold ${company.textClass}`}>{company.name}</span>
    </div>
  )
}

export default function Testimonials() {
  const rows = [
    [...COMPANIES, ...COMPANIES],
    [...COMPANIES.slice().reverse(), ...COMPANIES.slice().reverse()],
  ]

  return (
    <section className="mb-16">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-3">Trusted by leading companies</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          We proudly serve enterprises across India with reliable technology and service excellence.
        </p>
        <div className="w-20 h-1 bg-blue-600 mx-auto mt-5" />
      </div>

      <div className="space-y-6">
        {rows.map((row, idx) => (
          <div key={idx} className="relative overflow-hidden rounded-xl bg-white border border-gray-200">
            <div
              className="flex gap-6 whitespace-nowrap px-6 py-5"
              style={{
                animation: `${idx % 2 === 0 ? 'marquee' : 'marquee-reverse'} 28s linear infinite`,
              }}
            >
              {row.map((c, i) => (
                <LogoBadge key={`${c.name}-${i}`} company={c} />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 grid md:grid-cols-3 gap-6">
        <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-600">
          <h3 className="text-lg font-semibold text-blue-800 mb-2">98% satisfaction</h3>
          <p className="text-gray-700">Consistently high ratings from enterprise clients for support and uptime.</p>
        </div>
        <div className="bg-emerald-50 p-6 rounded-lg border-l-4 border-emerald-600">
          <h3 className="text-lg font-semibold text-emerald-800 mb-2">10,000+ devices managed</h3>
          <p className="text-gray-700">Robust processes and monitoring to keep fleets performing flawlessly.</p>
        </div>
        <div className="bg-purple-50 p-6 rounded-lg border-l-4 border-purple-600">
          <h3 className="text-lg font-semibold text-purple-800 mb-2">Pan-India coverage</h3>
          <p className="text-gray-700">Rapid response SLAs with engineers across major cities.</p>
        </div>
      </div>
    </section>
  )
}


