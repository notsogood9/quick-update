"use client";

import React from 'react';
import Image from 'next/image';

export default function OurStory() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Image */}
          <div className="relative">
            <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8">
              <Image
                src="/owern.jpg"
                alt="Ashmiti Enterprise Journey"
                width={500}
                height={400}
                className="w-full h-80 object-cover rounded-xl shadow-lg"
                priority
              />
            </div>
            
            {/* Timeline dots */}
            <div className="absolute -right-4 top-1/2 transform -translate-y-1/2">
              <div className="flex flex-col space-y-4">
                <div className="w-4 h-4 bg-green-500 rounded-full shadow-lg"></div>
                <div className="w-3 h-3 bg-blue-400 rounded-full shadow-lg"></div>
                <div className="w-2 h-2 bg-yellow-400 rounded-full shadow-lg"></div>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Our Story
            </h2>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600 font-bold">2002</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">The Beginning</h3>
                  <p className="text-gray-600">
                    Started as a small tech service company with a simple goal: help businesses 
                    with their printer and IT equipment needs.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 font-bold">2010</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Expansion</h3>
                  <p className="text-gray-600">
                    Expanded services to include comprehensive IT support and maintenance 
                    contracts across multiple states.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-purple-600 font-bold">2024</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Today</h3>
                  <p className="text-gray-600">
                    Serving 4000+ clients across India with reliable technology solutions 
                    and sustainable practices.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl border border-green-100">
              <p className="text-gray-700 italic">
                &ldquo;What started as solving printer problems for local businesses has grown into 
                a comprehensive technology partnership serving thousands of clients nationwide.&rdquo;
              </p>
              <div className="mt-3 text-sm text-green-600 font-medium">
                - Ramnath Mishra, Founder
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
