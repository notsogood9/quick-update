import { business, mapUrl } from "@/lib/business";


import React from 'react';

export default function AddressLocation() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Location</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">Visit us at our headquarters in Vadodara</p>
        </div>

        {/* Address Information */}
        <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-lg p-8 border border-green-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Address */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-3 flex items-center text-lg">
                <svg className="w-6 h-6 text-green-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Headquarters
              </h4>
              <p className="text-gray-700 text-lg font-semibold mb-2">Ashmiti Enterprise</p>
              <p className="text-gray-700 mb-1">{business.streetAddress}</p>
              
              <p className="text-gray-700 mb-4">{business.locality} - {business.postalCode}</p>
              <p className="text-gray-700 mb-1">{business.region}, India</p>
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-600 hover:text-green-700 font-medium inline-flex items-center mt-3"
              >
                View on Google Maps
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4m-4-6l6 6m0 0l-6 6m6-6H3" />
                </svg>
              </a>
            </div>

            {/* Contact Details */}
            <div>
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center text-lg">
                  <svg className="w-6 h-6 text-green-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Email
                </h4>
                <p className="text-gray-700 mb-2"><a href={`mailto:${business.email}`} className="text-green-600 hover:text-green-700 font-medium break-all min-w-0">{business.email}</a></p>
                <p className="text-gray-700"><a href={`mailto:${business.secondaryEmail}`} className="text-green-600 hover:text-green-700 font-medium break-all min-w-0">{business.secondaryEmail}</a></p>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center text-lg">
                  <svg className="w-6 h-6 text-green-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Phone
                </h4>
                <p className="text-gray-700 mb-2"><a href={business.phoneHref} className="text-green-600 hover:text-green-700 font-medium">9824541183</a> / <a href="tel:+919824541188" className="text-green-600 hover:text-green-700 font-medium">9824541188</a></p>
                <p className="text-gray-700 text-sm">Support: <a href={business.phoneHref} className="text-green-600 hover:text-green-700 font-medium">9824541183</a></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
