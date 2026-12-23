"use client";

import React from 'react';
import Image from 'next/image';

export default function TeamSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Unique Layout: Side-by-side with image */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Left: Vertical text and image - 2 columns */}
          <div className="lg:col-span-2">
            <div className="sticky top-24">
              <div className="mb-8">
                <h2 className="text-4xl font-bold text-gray-900 mb-4 writing-mode-vertical lg:writing-mode-horizontal">
                  Meet Our Team
                </h2>
                <div className="w-20 h-1 bg-green-600 mb-6"></div>
                <p className="text-gray-600">
                  The people behind your reliable service
                </p>
              </div>
              
              <div className="relative h-96 rounded-lg overflow-hidden">
                <Image
                  src="/owern.jpg"
                  alt="Ashmiti Enterprise Team"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>
          </div>

          {/* Right: Team members - 3 columns */}
          <div className="lg:col-span-3 space-y-6">
            {/* Founder */}
            <div className="border-l-4 border-green-600 pl-6 py-4 bg-white rounded-r-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl font-bold text-green-600">RM</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Ramnath Mishra</h3>
                  <p className="text-green-600 font-medium mb-2">Proprietor</p>
                  <p className="text-gray-600">
                    Founded Ashmiti Enterprise in 2002 with a vision to deliver high-performance, eco-friendly toner cartridge solutions through innovative recycling and refilling services. Supporting business printing and IT needs since 2002.
                  </p>
                </div>
              </div>
            </div>

            {/* Technical Lead */}
            <div className="border-l-4 border-blue-600 pl-6 py-4 bg-white rounded-r-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl font-bold text-blue-600">SJ</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Subhash Jha</h3>
                  <p className="text-blue-600 font-medium mb-2">Technical Lead</p>
                  <p className="text-gray-600">
                    Leads our technical operations with expertise in printer technology, cartridge recycling processes, and quality assurance. Ensures all products meet OEM standards and committed performance yields.
                  </p>
                </div>
              </div>
            </div>

            {/* Marketing Lead */}
            <div className="border-l-4 border-purple-600 pl-6 py-4 bg-white rounded-r-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl font-bold text-purple-600">R</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Rishi Mishra</h3>
                  <p className="text-purple-600 font-medium mb-2">Marketing Lead</p>
                  <p className="text-gray-600">
                    Drives our marketing initiatives and client relationships across multiple states. Focuses on building long-term partnerships with businesses and promoting sustainable printing solutions.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
