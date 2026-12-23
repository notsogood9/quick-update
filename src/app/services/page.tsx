import { pageMetadata } from '@/lib/seo';
import React from 'react'
import ServiceHero from '../componets/serviceHero'
import ServicesOverview from '../componets/servicesOverview'
import CartridgeServices from '../componets/cartridgeServices'
import PrinterServices from '@/app/componets/printerServices'
import ComputerLaptopServices from '@/app/componets/computerLaptopServices'
import ServiceCTA from '../componets/serviceCTA'


function OurOfferingsPage() {
  return (
    <div className='overflow-x-hidden'>
      <ServiceHero />
      <ServicesOverview />

      {/* Products Section */}
      <section id="products" className="py-16 bg-white scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Product Range</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Comprehensive cartridge solutions for all major printer brands
            </p>
          </div>

          {/* Product Image */}
          {/* <div className="flex justify-center mb-8">
            <div className="relative mx-auto w-full max-w-md">
              <div className="relative rounded-3xl overflow-hidden shadow-xl border border-gray-200">
                <Image
                  src="/cartdige/HP 12A.jpg"
                  alt="Ashmiti Cartridges"
                  width={480}
                  height={640}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div> */}

          {/* Cartridges Section */}
          {/* <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Cartridges</h3>
          </div> */}

          {/* Bulk Orders Section */}
          <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200">
            <h3 className="text-xl font-bold text-gray-900 mb-4">About Bulk Orders</h3>
            <p className="text-gray-700 mb-4">
              Tailored bulk supply programs for corporate and institutional needs. We offer:
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-gray-700">
              <li className="flex items-start">
                <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-emerald-500"></span>
                <span>Volume discounts for bulk orders</span>
              </li>
              <li className="flex items-start">
                <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-emerald-500"></span>
                <span>Scheduled delivery programs</span>
              </li>
              <li className="flex items-start">
                <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-emerald-500"></span>
                <span>Custom packaging and labeling</span>
              </li>
              <li className="flex items-start">
                <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-emerald-500"></span>
                <span>Dedicated account management</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <CartridgeServices />
      <PrinterServices />
      <ComputerLaptopServices />
      <ServiceCTA />
    </div>
  )
}

export default OurOfferingsPage

export const metadata = pageMetadata("Printing & IT Services in Vadodara", "Explore cartridge refilling, remanufactured toner, printer rentals, AMC, refurbished products and IT equipment from Ashmiti Enterprise in Vadodara.", "/services");
