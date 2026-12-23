"use client";

import Image from 'next/image';
import React from 'react';

const printerCategories = [
  {
    type: "Inkjet Printers",
    models: [
      { name: "HP DeskJet 2700 Series", range: "Quality", price: "₹500/month" },
      { name: "Canon PIXMA G Series", range: "Premium", price: "₹800/month" },
      { name: "Epson EcoTank L Series", range: "Premium", price: "₹900/month" }
    ]
  },
  {
    type: "Laser Printers",
    models: [
      { name: "HP LaserJet Pro M15", range: "Quality", price: "₹700/month" },
      { name: "Brother HL-L2321D", range: "Quality", price: "₹650/month" },
      { name: "Canon ImageClass LBP6030", range: "Premium", price: "₹1,000/month" }
    ]
  },
  {
    type: "Multifunction Printers",
    models: [
      { name: "HP DeskJet Ink Advantage", range: "Quality", price: "₹600/month" },
      { name: "Canon PIXMA TR Series", range: "Premium", price: "₹1,200/month" },
      { name: "Epson L3250/L5290", range: "Premium", price: "₹1,500/month" }
    ]
  }
];

export default function PrinterServices() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Printer Rental & Sales
          </h2>
          <p className="text-lg text-gray-600">
            Flexible rental plans or outright purchase - you choose
          </p>
        </div>

        {/* Visual Cards */}
        <div className="mb-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="relative mx-auto h-40 w-full overflow-hidden rounded-lg">
                <Image
                  src="/printer/Brother HL-L2321D.png"
                  alt="Brother HL-L2321D laser printer"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 240px, (min-width: 640px) 33vw, 80vw"
                />
              </div>
              <div className="mt-4 text-center text-sm text-gray-600">Compact Laser</div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="relative mx-auto h-40 w-full overflow-hidden rounded-lg">
                <Image
                  src="/printer/Brother DCP-L2520D.png"
                  alt="Brother DCP-L2520D multifunction printer"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 240px, (min-width: 640px) 33vw, 80vw"
                />
              </div>
              <div className="mt-4 text-center text-sm text-gray-600">Multifunction</div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="relative mx-auto h-40 w-full overflow-hidden rounded-lg">
                <Image
                  src="/printer/Brother DCP-L2640DW.webp"
                  alt="Brother DCP-L2640DW wireless printer"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 240px, (min-width: 640px) 33vw, 80vw"
                />
              </div>
              <div className="mt-4 text-center text-sm text-gray-600">Wireless Ready</div>
            </div>
          </div>
        </div>

        {/* Printer Showcase Gallery */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Featured Printer Models</h3>
            <p className="text-gray-600">Popular choices for businesses of all sizes</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            <div className="bg-white rounded-lg border border-gray-200 p-3 shadow-sm hover:shadow-md transition-shadow">
              <div className="relative w-full h-24 mb-2">
                <Image
                  src="/printer/HP LaserJet 1020 Plus.webp"
                  alt="HP LaserJet 1020 Plus"
                  fill
                  className="object-contain"
                  sizes="(min-width: 1024px) 120px, (min-width: 768px) 20vw, 40vw"
                />
              </div>
              <p className="text-xs font-medium text-gray-900 text-center">HP LaserJet 1020</p>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-3 shadow-sm hover:shadow-md transition-shadow">
              <div className="relative w-full h-24 mb-2">
                <Image
                  src="/printer/HP LaserJet P1108.avif"
                  alt="HP LaserJet P1108"
                  fill
                  className="object-contain"
                  sizes="(min-width: 1024px) 120px, (min-width: 768px) 20vw, 40vw"
                />
              </div>
              <p className="text-xs font-medium text-gray-900 text-center">HP LaserJet P1108</p>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-3 shadow-sm hover:shadow-md transition-shadow">
              <div className="relative w-full h-24 mb-2">
                <Image
                  src="/printer/HP LaserJet Pro MFP M126nw.webp"
                  alt="HP LaserJet Pro MFP M126nw"
                  fill
                  className="object-contain"
                  sizes="(min-width: 1024px) 120px, (min-width: 768px) 20vw, 40vw"
                />
              </div>
              <p className="text-xs font-medium text-gray-900 text-center">HP MFP M126nw</p>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-3 shadow-sm hover:shadow-md transition-shadow">
              <div className="relative w-full h-24 mb-2">
                <Image
                  src="/printer/Canon LBP2900-LBP2900B.jpeg"
                  alt="Canon LBP2900"
                  fill
                  className="object-contain"
                  sizes="(min-width: 1024px) 120px, (min-width: 768px) 20vw, 40vw"
                />
              </div>
              <p className="text-xs font-medium text-gray-900 text-center">Canon LBP2900</p>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-3 shadow-sm hover:shadow-md transition-shadow">
              <div className="relative w-full h-24 mb-2">
                <Image
                  src="/printer/Brother HL-L2440DW.webp"
                  alt="Brother HL-L2440DW"
                  fill
                  className="object-contain"
                  sizes="(min-width: 1024px) 120px, (min-width: 768px) 20vw, 40vw"
                />
              </div>
              <p className="text-xs font-medium text-gray-900 text-center">Brother HL-L2440DW</p>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-3 shadow-sm hover:shadow-md transition-shadow">
              <div className="relative w-full h-24 mb-2">
                <Image
                  src="/printer/ImageClass MF246dm.png"
                  alt="Canon ImageClass MF246dm"
                  fill
                  className="object-contain"
                  sizes="(min-width: 1024px) 120px, (min-width: 768px) 20vw, 40vw"
                />
              </div>
              <p className="text-xs font-medium text-gray-900 text-center">Canon MF246dm</p>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {printerCategories.map((category, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">{category.type}</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {category.models.map((model, idx) => (
                  <div 
                    key={idx}
                    className="border border-gray-200 rounded-lg p-4 hover:border-green-500 hover:shadow-md transition-all"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <span className={`text-xs font-medium px-2 py-1 rounded ${
                        model.range === "Premium"
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-700"
                      }`}>
                        {model.range}
                      </span>
                    </div>
                    
                    <h4 className="font-semibold text-gray-900 mb-2">{model.name}</h4>
                    
                    <div className="text-2xl font-bold text-green-600 mb-3">
                      {model.price}
                    </div>
                    
                    <div className="space-y-2 text-sm text-gray-600 mb-4">
                      <div className="flex items-center">
                        <svg className="w-4 h-4 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        Free Installation
                      </div>
                      <div className="flex items-center">
                        <svg className="w-4 h-4 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        Free Maintenance
                      </div>
                      <div className="flex items-center">
                        <svg className="w-4 h-4 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        Service Support
                      </div>
                    </div>
                    
                    <a href="tel:9824541188" suppressHydrationWarning className="w-full bg-green-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors inline-flex items-center justify-center">
                      Rent Now
                    </a>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Purchase Option */}
        <div className="mt-12 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-4">Want to Buy Instead?</h3>
              <p className="text-blue-100 mb-4">
                We also sell printers at competitive prices with warranty and after-sales support
              </p>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Best Market Prices
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Confirm warranty coverage
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Discuss setup and training
                </li>
              </ul>
            </div>
            <div className="text-center">
              <button suppressHydrationWarning className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Get Purchase Quote
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
