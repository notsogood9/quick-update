import React from 'react';

const offerings = [
  {
    title: "Ashmiti Remanufactured Cartridge",
    emphasis: "Remanufactured in our own facility",
    benefits: [
      "Remanufactured cartridges for compatible office printers.",
      "Ask about print testing, expected yield and cartridge compatibility before ordering."
    ],
    specializationsLabel: "We specialize in:",
    specializations: [
      "Fully remanufactured toner and ink cartridges.",
      "Replacement of all major components (drum, blade, PCR, toner)."
    ],
    products: [
      "Laser toner cartridges for HP, Canon, Brother, Samsung and more",
      "Inkjet cartridges for HP DeskJet, Canon PIXMA, Epson EcoTank series",
      "Bulk supply programs tailored for corporate and institutional needs"
    ]
  },
  {
    title: "Refurbished Products",
    emphasis: "Professionally restored, fully tested, ready to deploy",
    benefits: [
      "Laptops",
      "Computer Desktops / PCs",
      "Printers"
    ]
  },
  {
    title: "Printer & AMC Services",
    emphasis: "We manage your printing, so you can focus on your business",
    description: "Comprehensive managed print programs that keep your fleet always-on and hassle-free.",
    benefits: [
      "Rental options available",
      "Maintenance coverage by agreement",
      "Continuous uptime with prompt services"
    ],
    services: [
      "Printer & cartridge rental services",
      "Annual Maintenance Contracts (AMC)",
      "Pay-per-print & Managed Print Services (MPS)",
      "Doorstep support and on-site maintenance",
      "Handled end-to-end by Ashmiti’s trained professionals"
    ]
  },
  {
    title: "Printers, IT Equipment & Accessories",
    emphasis: "Enterprise-grade technology sourced from reputed B2B distributors",
    benefits: [
      "Printers",
      "Laptops, desktops, and peripherals",
      "Networking and cabling accessories"
    ],
    options: [
      "Outright purchase",
      "Monthly or yearly rental plans"
    ],
    note: "* All equipment sourced from reputed B2B distributors."
  }
];

export default function ServicesOverview() {
  return (
    <section id="our-offerings" className="py-16 bg-gradient-to-br from-slate-50 via-blue-50 to-green-50 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Offerings</h2>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto">
            A single partner for sustainable cartridges, refurbished hardware, managed services, and end-to-end technology sourcing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {offerings.map((item) => (
            <div
              key={item.title}
              className="bg-white border border-gray-200 rounded-2xl shadow-sm p-8 flex flex-col gap-6"
            >
              <div>
                <h3 className="text-2xl font-bold text-gray-900">{item.title}</h3>
                <p className="mt-2 text-sm font-medium uppercase tracking-wide text-green-600">
                  {item.emphasis}
                </p>
              </div>

              {item.description && (
                <p className="text-sm text-gray-600">{item.description}</p>
              )}

              {item.benefits && (
                <div>
                  <h4 className="text-sm font-semibold text-gray-800 mb-3">Benefits</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    {item.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start">
                        <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-green-500"></span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {item.specializations && (
                <div>
                  <div className="flex items-start">
                    <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-green-500"></span>
                    <div>
                      <span className="text-sm font-semibold text-gray-800">{item.specializationsLabel ?? 'We specialize in:'}</span>
                      <ul className="mt-2 space-y-1 text-sm text-gray-700 list-disc list-inside">
                        {item.specializations.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {item.products && (
                <div>
                  <h4 className="text-sm font-semibold text-gray-800 mb-3">Products List</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    {item.products.map((product) => (
                      <li key={product} className="flex items-start">
                        <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-blue-500"></span>
                        <span>{product}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {item.services && (
                <div>
                  <h4 className="text-sm font-semibold text-gray-800 mb-3">Our service solutions include</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    {item.services.map((service) => (
                      <li key={service} className="flex items-start">
                        <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-emerald-500"></span>
                        <span>{service}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {item.options && (
                <div>
                  <h4 className="text-sm font-semibold text-gray-800 mb-3">Options</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    {item.options.map((option) => (
                      <li key={option} className="flex items-start">
                        <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-indigo-500"></span>
                        <span>{option}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {item.note && (
                <p className="text-xs text-gray-500 italic">{item.note}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
