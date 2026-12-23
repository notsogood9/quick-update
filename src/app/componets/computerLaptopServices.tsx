"use client";

import React from 'react';
import Link from 'next/link';
import { business } from '@/lib/business';

const computerTypes = [
  {
    category: "Laptops",
    quality: [
      { name: "HP 15s/14s Series", specs: "i3, 8GB RAM, 256GB SSD", price: "₹1,500/month" },
      { name: "Dell Inspiron 15", specs: "i3, 8GB RAM, 512GB HDD", price: "₹1,600/month" },
      { name: "Lenovo IdeaPad Slim", specs: "i3, 8GB RAM, 256GB SSD", price: "₹1,550/month" }
    ],
    premium: [
      { name: "HP Pavilion/Envy", specs: "i5, 16GB RAM, 512GB SSD", price: "₹2,500/month" },
      { name: "Dell XPS/Latitude", specs: "i5, 16GB RAM, 512GB SSD", price: "₹3,000/month" },
      { name: "Lenovo ThinkPad", specs: "i5, 16GB RAM, 512GB SSD", price: "₹2,800/month" }
    ]
  },
  {
    category: "Desktop Computers",
    quality: [
      { name: "HP Desktop", specs: "i3, 8GB RAM, 1TB HDD, 19\" Monitor", price: "₹1,200/month" },
      { name: "Dell OptiPlex", specs: "i3, 8GB RAM, 500GB HDD, Monitor", price: "₹1,300/month" },
      { name: "Assembled PC", specs: "i3, 8GB RAM, 1TB HDD, 19\" Monitor", price: "₹1,100/month" }
    ],
    premium: [
      { name: "HP EliteDesk", specs: "i5, 16GB RAM, 512GB SSD, 22\" Monitor", price: "₹2,200/month" },
      { name: "Dell Precision", specs: "i5, 16GB RAM, 1TB HDD, 24\" Monitor", price: "₹2,500/month" },
      { name: "Custom Workstation", specs: "i7, 16GB RAM, 512GB SSD, 24\" Monitor", price: "₹3,000/month" }
    ]
  }
];

export default function ComputerLaptopServices() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-sm text-gray-600 mb-6">Catalogue prices and configurations are indicative. Confirm current price, taxes, stock, specifications and service terms in your quotation before ordering.</p>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Laptop & Computer Rental
          </h2>
          <p className="text-lg text-gray-600">
            Quality and Premium configurations for every need
          </p>
        </div>

        {/* Visual Cards (Inline SVG Illustrations) */}
        <div className="mb-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Laptops */}
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="mx-auto h-40 w-full flex items-center justify-center">
                <svg viewBox="0 0 160 120" className="h-full w-auto" xmlns="http://www.w3.org/2000/svg">
                  <rect x="20" y="90" width="120" height="8" rx="4" fill="#9ca3af" />
                  <rect x="30" y="30" width="100" height="50" rx="6" fill="#111827" />
                  <rect x="35" y="35" width="90" height="35" rx="4" fill="#1f2937" />
                </svg>
              </div>
              <div className="mt-4 text-center text-sm text-gray-600">Laptops</div>
            </div>
            {/* Desktops */}
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="mx-auto h-40 w-full flex items-center justify-center">
                <svg viewBox="0 0 160 120" className="h-full w-auto" xmlns="http://www.w3.org/2000/svg">
                  <rect x="20" y="95" width="120" height="8" rx="4" fill="#e5e7eb" />
                  <rect x="30" y="25" width="80" height="50" rx="6" fill="#111827" />
                  <rect x="35" y="30" width="70" height="35" rx="4" fill="#1f2937" />
                  <rect x="115" y="50" width="15" height="25" rx="3" fill="#374151" />
                </svg>
              </div>
              <div className="mt-4 text-center text-sm text-gray-600">Desktops</div>
            </div>
            {/* Workstations */}
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="mx-auto h-40 w-full flex items-center justify-center">
                <svg viewBox="0 0 160 120" className="h-full w-auto" xmlns="http://www.w3.org/2000/svg">
                  <rect x="18" y="95" width="124" height="8" rx="4" fill="#e5e7eb" />
                  <rect x="30" y="26" width="100" height="36" rx="8" fill="#10b981" />
                  <rect x="45" y="34" width="70" height="20" rx="4" fill="#34d399" />
                </svg>
              </div>
              <div className="mt-4 text-center text-sm text-gray-600">Workstations</div>
            </div>
          </div>
        </div>

        {computerTypes.map((type, typeIndex) => (
          <div key={typeIndex} className="mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">{type.category}</h3>
            
            {/* Quality Range */}
            <div className="mb-8">
              <div className="flex items-center mb-4">
                <span className="bg-gray-200 text-gray-700 px-4 py-1 rounded-full text-sm font-medium">
                  Quality Range
                </span>
                <span className="ml-3 text-sm text-gray-600">Perfect for everyday use</span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {type.quality.map((item, idx) => (
                  <div key={idx} className="border border-gray-200 rounded-lg p-5 hover:border-gray-400 hover:shadow-md transition-all">
                    <h4 className="font-bold text-gray-900 mb-2">{item.name}</h4>
                    <p className="text-sm text-gray-600 mb-3">{item.specs}</p>
                    <div className="text-2xl font-bold text-green-600 mb-4">{item.price}</div>
                    <a href={business.phoneHref} suppressHydrationWarning className="w-full bg-gray-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-gray-700 transition-colors inline-flex items-center justify-center">
                      Rent Now
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Premium Range */}
            <div>
              <div className="flex items-center mb-4">
                <span className="bg-green-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                  Premium Range
                </span>
                <span className="ml-3 text-sm text-gray-600">High performance for professionals</span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {type.premium.map((item, idx) => (
                  <div key={idx} className="border-2 border-green-500 bg-green-50 rounded-lg p-5 hover:shadow-lg transition-all">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-gray-900">{item.name}</h4>
                      <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{item.specs}</p>
                    <div className="text-2xl font-bold text-green-600 mb-4">{item.price}</div>
                    <Link href="/contact" suppressHydrationWarning className="w-full bg-green-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors">Enquire about rental</Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}

        {/* Additional Info */}
        <div className="mt-12 bg-gray-50 rounded-xl p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">What&apos;s Included:</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <div className="font-semibold text-gray-900">Free Setup</div>
                <div className="text-sm text-gray-600">We install everything</div>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <div className="font-semibold text-gray-900">Free Maintenance</div>
                <div className="text-sm text-gray-600">Regular servicing included</div>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
              </div>
              <div>
                <div className="font-semibold text-gray-900">Easy Upgrades</div>
                <div className="text-sm text-gray-600">Switch models anytime</div>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <div className="font-semibold text-gray-900">Service Support</div>
                <div className="text-sm text-gray-600">Always here to help</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
