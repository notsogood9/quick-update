import Link from 'next/link';
import ServiceModel, { ModelDetails } from './ServiceModel';

const services = [
  {
    key: 'recycling', href: '/services/remanufactured-cartridge',
    title: 'Toner Cartridge Recycling & Exchange',
    description: 'Exchange used toner cartridges for remanufactured replacements to reduce waste.',
    glow: 'hover:shadow-emerald-300/60',
    borderColor: 'border-emerald-100',
    hoverBorder: 'hover:border-emerald-200',
    textColor: 'text-gray-800',
    linkColor: 'text-emerald-600 hover:text-emerald-700'
  },
  {
    key: 'rentals_sales', href: '/services/printer-it-equipment',
    title: 'Office Equipment Rentals & Sales',
    description: 'Rent or buy printers, copiers, desktops and laptops for your team.',
    glow: 'hover:shadow-blue-300/60',
    borderColor: 'border-blue-100',
    hoverBorder: 'hover:border-blue-200',
    textColor: 'text-gray-800',
    linkColor: 'text-blue-600 hover:text-blue-700'
  },
  {
    key: 'amc_support', href: '/services/printer-amc',
    title: 'Annual Maintenance Contracts (AMC)',
    description: 'Plan routine servicing and get help with printer faults and computer repairs.',
    glow: 'hover:shadow-purple-300/60',
    borderColor: 'border-purple-100',
    hoverBorder: 'hover:border-purple-200',
    textColor: 'text-gray-800',
    linkColor: 'text-purple-600 hover:text-purple-700'
  },
] as const;

export default function ServicesOverview() {
  return (
    <section className="relative w-full bg-white overflow-visible py-10 sm:py-28">
      
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `radial-gradient(circle at 2px 2px, rgb(0 0 0) 1px, transparent 0)`,
        backgroundSize: '40px 40px'
      }}></div>
      
      {/* Main Content Container */}
      <div className="relative mx-auto max-w-7xl px-4">
        
        {/* Header */}
        <div className="text-center mb-6 sm:mb-7">
          <div className="inline-block">
            <span className="service-badge text-sm font-accent font-medium text-emerald-700 bg-emerald-50 px-5 py-2.5 rounded-full mb-3 inline-block border border-emerald-100">
              Services Overview
            </span>
          </div>
          <h2 className="service-title text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-gray-800 mb-2 leading-tight">
            Office printing and IT services in Vadodara
          </h2>
          <p className="service-description text-base sm:text-lg font-sans text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Ashmiti Enterprise helps businesses across Gujarat choose office equipment, maintain it and reuse toner cartridges.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
          {services.map((service) => (
            <div
              key={service.key}
              className={`service-card group relative overflow-visible flex flex-col items-center text-center p-4 lg:p-5 bg-white/90 backdrop-blur-sm rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 border ${service.borderColor} ${service.hoverBorder} ${service.glow}`}
            >
              {/* subtle overlay on hover */}
              <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-b from-white/0 via-white/0 to-gray-50/60 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <ServiceModel kind={service.key} />

              <div className="service-content">
                <h3 className={`text-xl font-heading font-semibold ${service.textColor} mb-3 leading-snug`}>
                  <Link href={service.href} className="after:absolute after:inset-0 after:z-10 after:rounded-3xl focus-visible:after:ring-2 focus-visible:after:ring-emerald-700">
                    {service.title}
                  </Link>
                </h3>
                <ModelDetails kind={service.key} description={service.description} />
              </div>
              
              <span
                className={`service-link mt-auto inline-flex items-center px-3 max-sm:min-h-12 py-1.5 rounded-full bg-gray-50 hover:bg-gray-100 ${service.linkColor} font-accent font-medium text-sm transition-all duration-300`}
              >
                Learn more
                <svg className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
