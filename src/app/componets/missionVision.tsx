"use client";

import React from 'react';
import Image from 'next/image';

export default function MissionVision() {
  return (
    <section className="py-20 bg-white" id="profile">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Our Values Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-green-600 bg-green-50 px-4 py-2 rounded-full mb-4 inline-block">
            Our Values
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            What Drives Us Forward
          </h2>
          <div className="flex gap-2 mb-6 justify-center">
            <div className="w-12 h-1 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full"></div>
            <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"></div>
            <div className="w-12 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
          </div>
        </div>

        {/* What Drives Us Forward */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {[
            {
              icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              ),
              title: "Remanufacturing Excellence",
              description: "Cartridge remanufacturing helps extend the use of suitable cartridge components.",
              color: "green"
            },
            {
              icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ),
              title: "Commitment to Quality",
              description: "From print clarity to durability—we hold uncompromising quality standards across products and services.",
              color: "blue"
            },
            {
              icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              ),
              title: "Relationships Beyond Contracts",
              description: "Long‑term partnerships built on consistency, care, and transparency.",
              color: "purple"
            },
            {
              icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              ),
              title: "Sustainability at the Core",
              description: "Remanufacturing and recycling initiatives that help clients adopt greener printing.",
              color: "emerald"
            }
          ].map((value, index) => (
            <div key={index} className="bg-white p-6 rounded-2xl border border-gray-200 hover:border-gray-300 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className={`w-16 h-16 bg-${value.color}-100 rounded-xl flex items-center justify-center mb-4`}>
                <div className={`text-${value.color}-600`}>
                  {value.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>

        {/* Mission - Image Left */}
        {/* done */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="mb-6 lg:mb-0">
            <div className="relative h-64 sm:h-72 md:h-80 lg:h-96 rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/aboutImages/tech.png"
                alt="Excellence in Sustainable Technology"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>

          <div className="lg:pl-8">
            <div className="max-w-xl mx-auto lg:mx-0">
            <div className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium mb-4">
              Our Mission
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-3xl font-bold text-gray-900 mb-6">
              Excellence in Sustainable Technology
            </h2>
            <div className="space-y-4 text-gray-600">
              <p>
                To deliver high-performance, eco-friendly toner cartridge solutions through our innovative recycling and refilling services, helping businesses save costs while protecting the environment.
              </p>
              <p>
                We unite excellence and innovation to provide comprehensive technology and printing services that meet the evolving needs of modern businesses across India.
              </p>
            </div>
            <div className="mt-6 flex items-center space-x-4">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 sm:w-10 rounded-full bg-green-200 border-2 border-white"></div>
                <div className="w-8 h-8 sm:w-10 rounded-full bg-blue-200 border-2 border-white"></div>
                <div className="w-8 h-8 sm:w-10 rounded-full bg-purple-200 border-2 border-white"></div>
              </div>
              <span className="text-sm text-gray-600">Printing and IT support for businesses</span>
            </div>
            </div>
          </div>
        </div>

        {/* Vision - Image Right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-4">
              Our Vision
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-3xl font-bold text-gray-900 mb-6">Our Vision</h2>
            <div className="space-y-4 text-gray-600">
              <p>To be recognized as India’s most trusted and innovative service provider for complete printing solutions — setting new benchmarks in quality, reliability, environmental responsibility, and customer satisfaction.</p>
              <p>At Ashmiti, we aim to transform the casual “chalega, kya kare” attitude into a confident “arey, Ashmiti ko call kijiye — printer aur cartridge dono ka result top milega!” We believe printing should never be a compromise, but a standard of excellence.</p>
              <p className="font-semibold text-gray-800">We promise to maintain cartridge quality that ensures:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Precision Printing</strong> – every page reflects clarity, detail, and perfection.</li>
                <li><strong>Zero Damage Assurance</strong> – leak‑proof cartridges protect your printer’s health.</li>
                <li><strong>Smart Savings, Brighter Results</strong> – save more while maintaining professional print discipline.</li>
              </ul>
              <p>At Ashmiti, we don’t just print, we set the standard.</p>
            </div>
          </div>

          <div>
            <div className="relative h-64 sm:h-72 md:h-80 lg:h-96 rounded-2xl overflow-hidden shadow-xl bg-gradient-to-br from-blue-100 to-purple-100">
              <Image
                src="https://images.unsplash.com/photo-1455849318743-b2233052fcff?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8T3VyJTIwVmlzaW9ufGVufDB8fDB8fHww"
                alt="Our Vision - sustainable technology"
                fill
                className="object-cover"
                unoptimized
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6 text-right">
                <div className="text-sm font-medium mb-1 text-white/80">Where We&apos;re Going</div>
                <div className="text-2xl font-bold text-white">Vision</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
