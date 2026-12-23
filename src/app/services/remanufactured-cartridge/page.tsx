import ServiceDetails from "@/app/componets/ServiceDetails";
import { pageMetadata } from '@/lib/seo';
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import CartridgeServices from '@/app/componets/cartridgeServices'
import ServiceCTA from '@/app/componets/serviceCTA'
import ServiceHeroCTA from '@/app/componets/serviceHeroCTA'


export default function AshmitiRemanufacturedCartridge() {
  return (
    <div className='overflow-x-hidden'>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-emerald-50 via-white to-blue-50 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="text-sm text-gray-500 mb-8">
            <Link href="/" className="hover:text-gray-700">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/services" className="hover:text-gray-700">Services</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-700">Ashmiti Remanufactured Cartridge</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
                Ashmiti Remanufactured Cartridge
              </h1>
              <p className="text-xl text-gray-600 mb-4">
                <strong>Remanufactured in our own facility</strong>
              </p>
              <p className="text-lg text-gray-700 mb-8">
                Remanufactured cartridges for compatible office printers. Ask about print testing, expected yield and cartridge compatibility before ordering.
              </p>


              {/* Key Benefits */}
              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <span className="mt-1 mr-3 h-2 w-2 rounded-full bg-emerald-500"></span>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">We specialize in:</h3>
                    <ul className="text-gray-700 space-y-1 ml-4 list-disc">
                      <li>Fully remanufactured toner and ink cartridges</li>
                      <li>Replacement of all major components (drum, blade, PCR, toner)</li>
                    </ul>
                  </div>
                </div>
              </div>

              <ServiceHeroCTA />

              <p className="mt-6 text-sm text-gray-600">Share your model, quantity and location. Availability, charges and service terms are confirmed in your quotation.</p>
            </div>

            <div className="hidden lg:block">
              <div className="relative mx-auto w-full max-w-md">
                <div className="relative rounded-3xl overflow-hidden shadow-xl border border-gray-200">
                  <Image
                    src="/cartdige/HP 12A.jpg"
                    alt="Ashmiti Remanufactured Cartridge"
                    width={480}
                    height={640}
                    className="w-full h-full object-cover"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 bg-white has-[>div:empty]:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Product Range</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Comprehensive cartridge solutions for all major printer brands
            </p>
          </div> */}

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


        </div>
      </section>


      {/* Detailed Cartridge Catalog */}
      <CartridgeServices />

      {/* CTA Section */}
      <ServiceDetails slug="remanufactured-cartridge" />
      <ServiceCTA />
    </div>
  )
}

export const metadata = pageMetadata("Toner Cartridge Refilling & Exchange in Vadodara", "Discuss toner cartridge refilling, remanufactured cartridges and bulk supply in Vadodara. Share your printer model and cartridge code for a suitable quotation.", "/services/remanufactured-cartridge");
