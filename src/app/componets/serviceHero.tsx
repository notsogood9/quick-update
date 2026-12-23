"use client";

import Image from 'next/image';
import React from 'react';
import Link from 'next/link';

export default function ServiceHero() {
  return (
    <section className="bg-white pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="text-sm text-gray-500 mb-8">
          <Link href="/" className="hover:text-gray-700">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-700">Our Offerings</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl sm:text-5xl font-heading font-bold text-gray-900 mb-6">
              Complete IT & Printing Offerings for Your Business
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Explore Ashmiti’s comprehensive portfolio across cartridges, devices, and managed print services.
            </p>

            <p className="text-gray-600">Based in Vadodara. Ask about model availability, delivery and the service plan for your location.</p>
          </div>

          <div className="hidden lg:block">
            <div className="relative mx-auto w-full max-w-md">
              <div className="relative rounded-3xl overflow-hidden shadow-xl border border-gray-200">
                <Image
                  src="/printer/Brother HL-L2321D.png"
                  alt="Professional-grade Brother printer"
                  width={480}
                  height={640}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>

              <div className="absolute -bottom-10 -left-10 hidden xl:block">
                <div className="relative rounded-2xl overflow-hidden shadow-lg border border-white bg-white">
                  <Image
                    src="/cartdige/88A.webp"
                    alt="HP 88A remanufactured cartridge"
                    width={220}
                    height={220}
                    className="w-56 h-56 object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

