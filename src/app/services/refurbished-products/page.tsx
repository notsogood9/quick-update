import ServiceDetails from "@/app/componets/ServiceDetails";
import { pageMetadata } from '@/lib/seo';
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import ServiceCTA from '@/app/componets/serviceCTA'
import ServiceHeroCTA from '@/app/componets/serviceHeroCTA'


export default function RefurbishedProducts() {
  return (
    <div className='overflow-x-hidden'>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="text-sm text-gray-500 mb-8">
            <Link href="/" className="hover:text-gray-700">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/services" className="hover:text-gray-700">Services</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-700">Refurbished Products</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
                Refurbished Products
              </h1>
              <p className="text-xl text-gray-600 mb-4">
                <strong>Professionally restored, fully tested, ready to deploy</strong>
              </p>
              <p className="text-lg text-gray-700 mb-8">
                High-quality refurbished IT equipment that delivers exceptional performance at a fraction of the cost. Every device undergoes rigorous testing and restoration to ensure reliability.
              </p>


              <p className="text-sm text-gray-600">Share your model, quantity and location. Availability, charges and service terms are confirmed in your quotation.</p>
            </div>

            <div className="hidden lg:block">
              <div className="relative mx-auto w-full max-w-md">
                <div className="relative rounded-3xl overflow-hidden shadow-xl border border-gray-200">
                  <Image
                    src="/printer/HP LaserJet 1007 Printer.jpg"
                    alt="Refurbished Products"
                    width={480}
                    height={640}
                    className="w-full h-full object-cover"
                    priority
                  />
                </div>
              </div>
            </div>
              <ServiceHeroCTA />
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
          </div} */}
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

      {/* Products Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Refurbished Product Range</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Professionally restored and fully tested equipment ready for immediate deployment
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Laptops */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl border border-blue-200 hover:shadow-lg transition-shadow">
              <div className="mb-6">
                <div className="w-16 h-16 bg-blue-500 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Laptops</h3>
              </div>
              <ul className="space-y-3 text-gray-700 mb-6">
                <li className="flex items-start">
                  <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-blue-500"></span>
                  <span>Business-grade laptops from HP, Dell, Lenovo</span>
                </li>
                <li className="flex items-start">
                  <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-blue-500"></span>
                  <span>Latest generation processors (Intel Core i5/i7, AMD Ryzen)</span>
                </li>
                <li className="flex items-start">
                  <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-blue-500"></span>
                  <span>SSD storage upgrades available</span>
                </li>
                <li className="flex items-start">
                  <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-blue-500"></span>
                  <span>Windows 10/11 pre-installed and licensed</span>
                </li>
              </ul>
              <div className="pt-4 border-t border-blue-200">
                <p className="text-sm font-semibold text-blue-700">Starting from ₹15,000</p>
              </div>
            </div>

            {/* Computer Desktops / PCs */}
            <div className="bg-gradient-to-br from-purple-50 to-violet-50 p-8 rounded-2xl border border-purple-200 hover:shadow-lg transition-shadow">
              <div className="mb-6">
                <div className="w-16 h-16 bg-purple-500 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Computer Desktops / PCs</h3>
              </div>
              <ul className="space-y-3 text-gray-700 mb-6">
                <li className="flex items-start">
                  <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-purple-500"></span>
                  <span>Desktop towers and all-in-one PCs</span>
                </li>
                <li className="flex items-start">
                  <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-purple-500"></span>
                  <span>HP, Dell, Lenovo business desktops</span>
                </li>
                <li className="flex items-start">
                  <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-purple-500"></span>
                  <span>Upgraded RAM and storage options</span>
                </li>
                <li className="flex items-start">
                  <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-purple-500"></span>
                  <span>Ready for office deployment</span>
                </li>
              </ul>
              <div className="pt-4 border-t border-purple-200">
                <p className="text-sm font-semibold text-purple-700">Starting from ₹12,000</p>
              </div>
            </div>

            {/* Printers */}
            <div className="bg-gradient-to-br from-emerald-50 to-green-50 p-8 rounded-2xl border border-emerald-200 hover:shadow-lg transition-shadow">
              <div className="mb-6">
                <div className="w-16 h-16 bg-emerald-500 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Printers</h3>
              </div>
              <ul className="space-y-3 text-gray-700 mb-6">
                <li className="flex items-start">
                  <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-emerald-500"></span>
                  <span>Laser printers and MFPs</span>
                </li>
                <li className="flex items-start">
                  <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-emerald-500"></span>
                  <span>HP, Canon, Brother, Samsung models</span>
                </li>
                <li className="flex items-start">
                  <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-emerald-500"></span>
                  <span>Fully serviced and calibrated</span>
                </li>
                <li className="flex items-start">
                  <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-emerald-500"></span>
                  <span>Test prints verified before dispatch</span>
                </li>
              </ul>
              <div className="pt-4 border-t border-emerald-200">
                <p className="text-sm font-semibold text-emerald-700">Starting from ₹8,000</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Refurbishment Process</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Every device goes through a comprehensive restoration and testing process
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl border border-gray-200 text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Inspection</h3>
              <p className="text-sm text-gray-600">Thorough assessment of hardware condition and components</p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-200 text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-purple-600">2</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Restoration</h3>
              <p className="text-sm text-gray-600">Replacement of worn parts, cleaning, and cosmetic restoration</p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-200 text-center">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-emerald-600">3</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Testing</h3>
              <p className="text-sm text-gray-600">Comprehensive functionality and performance testing</p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-200 text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-orange-600">4</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Quality Check</h3>
              <p className="text-sm text-gray-600">Final quality assurance before packaging and dispatch</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Choose Our Refurbished Products?</h2>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <span className="mt-1 mr-3 h-2 w-2 rounded-full bg-blue-500"></span>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Significant Cost Savings</h3>
                    <p className="text-gray-600">Compare the quoted price, condition and running costs with a suitable new model</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="mt-1 mr-3 h-2 w-2 rounded-full bg-blue-500"></span>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Confirm Warranty Terms</h3>
                    <p className="text-gray-600">Confirm the warranty coverage for your selected item in writing</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="mt-1 mr-3 h-2 w-2 rounded-full bg-blue-500"></span>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Fully Tested</h3>
                    <p className="text-gray-600">Every device undergoes rigorous testing before dispatch</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="mt-1 mr-3 h-2 w-2 rounded-full bg-blue-500"></span>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Ready to Deploy</h3>
                    <p className="text-gray-600">Pre-configured and ready for immediate use</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="mt-1 mr-3 h-2 w-2 rounded-full bg-blue-500"></span>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Eco-Friendly</h3>
                    <p className="text-gray-600">Reduce electronic waste by choosing refurbished</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl border border-blue-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">What&apos;s Included?</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-blue-500"></span>
                  <span>Device fully tested and functional</span>
                </li>
                <li className="flex items-start">
                  <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-blue-500"></span>
                  <span>Written warranty terms, where applicable</span>
                </li>
                <li className="flex items-start">
                  <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-blue-500"></span>
                  <span>Original or compatible accessories</span>
                </li>
                <li className="flex items-start">
                  <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-blue-500"></span>
                  <span>Cleaned and sanitized</span>
                </li>
                <li className="flex items-start">
                  <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-blue-500"></span>
                  <span>Professional packaging</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <ServiceDetails slug="refurbished-products" />
      <ServiceCTA />
    </div>
  )
}

export const metadata = pageMetadata("Refurbished Printers & Computers in Vadodara", "Enquire about refurbished printers, laptops and desktops in Vadodara. Confirm model availability, condition, configuration and written warranty terms before purchase.", "/services/refurbished-products");
