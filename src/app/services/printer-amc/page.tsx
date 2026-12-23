import ServiceDetails from "@/app/componets/ServiceDetails";
import { pageMetadata } from '@/lib/seo';
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import ServiceCTA from '@/app/componets/serviceCTA'
import ServiceHeroCTA from '@/app/componets/serviceHeroCTA'


export default function ManagedPrintingAndRentalServices() {
  return (
    <div className='overflow-x-hidden'>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-50 via-white to-violet-50 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="text-sm text-gray-500 mb-8">
            <Link href="/" className="hover:text-gray-700">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/services" className="hover:text-gray-700">Services</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-700">Printer & AMC Services</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
                Printer & AMC Services
              </h1>
              <p className="text-xl text-gray-600 mb-4">
                <strong>We manage your printing, so you can focus on your business</strong>
              </p>
              <p className="text-lg text-gray-700 mb-8">
                Printer rental and maintenance arrangements for office teams. Discuss your print volume, service location and required coverage with us.
              </p>

              <ServiceHeroCTA />

              {/* Key Benefits */}
              <div className="space-y-3 mb-8">
                <div className="flex items-center">
                  <span className="mr-3 h-2 w-2 rounded-full bg-purple-500"></span>
                  <span className="text-gray-700 font-medium">Rental options available</span>
                </div>
                <div className="flex items-center">
                  <span className="mr-3 h-2 w-2 rounded-full bg-purple-500"></span>
                  <span className="text-gray-700 font-medium">Maintenance coverage by agreement</span>
                </div>
                <div className="flex items-center">
                  <span className="mr-3 h-2 w-2 rounded-full bg-purple-500"></span>
                  <span className="text-gray-700 font-medium">Continuous uptime with prompt services</span>
                </div>
              </div>

              <p className="text-sm text-gray-600">Share your model, quantity and location. Availability, charges and service terms are confirmed in your quotation.</p>
            </div>

            <div className="hidden lg:block">
              <div className="relative mx-auto w-full max-w-md">
                <div className="relative rounded-3xl overflow-hidden shadow-xl border border-gray-200">
                  <Image
                    src="/printer/HP LaserJet Pro M1536dnf MFP.jpg"
                    alt="Managed Printing Services"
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

      {/* Services Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Service Solutions</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              End-to-end managed print services handled by Ashmiti&apos;s trained professionals
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Printer & Cartridge Rental */}
            <div className="bg-gradient-to-br from-purple-50 to-violet-50 p-8 rounded-2xl border border-purple-200 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-purple-500 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Printer & Cartridge Rental Services</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-purple-500"></span>
                  <span>Flexible rental terms (monthly/yearly)</span>
                </li>
                <li className="flex items-start">
                  <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-purple-500"></span>
                  <span>Latest printer models available</span>
                </li>
                <li className="flex items-start">
                  <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-purple-500"></span>
                  <span>Cartridge supply included</span>
                </li>
                <li className="flex items-start">
                  <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-purple-500"></span>
                  <span>Easy upgrade options</span>
                </li>
              </ul>
            </div>

            {/* Annual Maintenance Contracts */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl border border-blue-200 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-500 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Annual Maintenance Contracts (AMC)</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-blue-500"></span>
                  <span>Preventive maintenance schedules</span>
                </li>
                <li className="flex items-start">
                  <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-blue-500"></span>
                  <span>Priority support and service</span>
                </li>
                <li className="flex items-start">
                  <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-blue-500"></span>
                  <span>Cost-effective annual plans</span>
                </li>
                <li className="flex items-start">
                  <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-blue-500"></span>
                  <span>Standby equipment provided if needed</span>
                </li>
              </ul>
            </div>

            {/* Pay-per-Print & MPS */}
            <div className="bg-gradient-to-br from-emerald-50 to-green-50 p-8 rounded-2xl border border-emerald-200 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-emerald-500 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Pay-per-Print & Managed Print Services (MPS)</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-emerald-500"></span>
                  <span>Pay only for what you print</span>
                </li>
                <li className="flex items-start">
                  <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-emerald-500"></span>
                  <span>Comprehensive print fleet management</span>
                </li>
                <li className="flex items-start">
                  <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-emerald-500"></span>
                  <span>Usage monitoring and reporting</span>
                </li>
                <li className="flex items-start">
                  <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-emerald-500"></span>
                  <span>Optimized print costs</span>
                </li>
              </ul>
            </div>

            {/* Doorstep Support */}
            <div className="bg-gradient-to-br from-orange-50 to-red-50 p-8 rounded-2xl border border-orange-200 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-orange-500 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Doorstep Support & On-Site Maintenance</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-orange-500"></span>
                  <span>On-site service visits</span>
                </li>
                <li className="flex items-start">
                  <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-orange-500"></span>
                  <span>Rapid response times</span>
                </li>
                <li className="flex items-start">
                  <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-orange-500"></span>
                  <span>Expert technicians</span>
                </li>
                <li className="flex items-start">
                  <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-orange-500"></span>
                  <span>Minimal downtime</span>
                </li>
              </ul>
            </div>

            {/* End-to-End Management */}
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-8 rounded-2xl border border-indigo-200 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-indigo-500 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">End-to-End Management</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-indigo-500"></span>
                  <span>Handled by Ashmiti&apos;s trained professionals</span>
                </li>
                <li className="flex items-start">
                  <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-indigo-500"></span>
                  <span>Single point of contact</span>
                </li>
                <li className="flex items-start">
                  <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-indigo-500"></span>
                  <span>Proactive maintenance</span>
                </li>
                <li className="flex items-start">
                  <span className="mt-1 mr-2 h-2 w-2 rounded-full bg-indigo-500"></span>
                  <span>Complete accountability</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Managed Print Services?</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Focus on your core business while we handle all your printing needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Financial Benefits</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="mt-1 mr-3 h-2 w-2 rounded-full bg-purple-500"></span>
                  <span>No upfront capital investment required</span>
                </li>
                <li className="flex items-start">
                  <span className="mt-1 mr-3 h-2 w-2 rounded-full bg-purple-500"></span>
                  <span>Predictable monthly costs</span>
                </li>
                <li className="flex items-start">
                  <span className="mt-1 mr-3 h-2 w-2 rounded-full bg-purple-500"></span>
                  <span>Reduced total cost of ownership</span>
                </li>
                <li className="flex items-start">
                  <span className="mt-1 mr-3 h-2 w-2 rounded-full bg-purple-500"></span>
                  <span>Budget-friendly payment plans</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Operational Benefits</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="mt-1 mr-3 h-2 w-2 rounded-full bg-blue-500"></span>
                  <span>Maintenance coverage by agreement</span>
                </li>
                <li className="flex items-start">
                  <span className="mt-1 mr-3 h-2 w-2 rounded-full bg-blue-500"></span>
                  <span>Continuous uptime with prompt services</span>
                </li>
                <li className="flex items-start">
                  <span className="mt-1 mr-3 h-2 w-2 rounded-full bg-blue-500"></span>
                  <span>Standby equipment provided during repairs</span>
                </li>
                <li className="flex items-start">
                  <span className="mt-1 mr-3 h-2 w-2 rounded-full bg-blue-500"></span>
                  <span>Support availability as agreed in your service plan</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Simple process to get started with managed print services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-purple-600">1</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Consultation</h3>
              <p className="text-sm text-gray-600">We assess your printing needs and requirements</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">2</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Custom Plan</h3>
              <p className="text-sm text-gray-600">We create a tailored solution for your business</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-emerald-600">3</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Installation</h3>
              <p className="text-sm text-gray-600">Equipment installed and configured at your location</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-orange-600">4</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Ongoing Support</h3>
              <p className="text-sm text-gray-600">Continuous monitoring and maintenance</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <ServiceDetails slug="printer-amc" />
      <ServiceCTA />
    </div>
  )
}

export const metadata = pageMetadata("Printer Rental & AMC in Vadodara", "Discuss printer rentals, annual maintenance contracts and office equipment support in Vadodara. Confirm coverage, consumables and response terms in your quotation.", "/services/printer-amc");
