"use client";

import Image from "next/image";

export default function AboutUs() {
  return (
    <section className="py-10 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 items-center">
          <div>
            <div className="text-sm font-medium text-green-600 bg-green-50 px-3 py-1 rounded-full mb-2 inline-block">Ashmiti Enterprise · Since 2002</div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-2">Why we remanufacture toner cartridges</h2>
            <p className="text-gray-600 leading-relaxed mb-2">
              Our founder, Ramnath Mishra, saw that some cartridges stopped working after just a few refills. Replacing them drove up printing costs for local offices.
            </p>
            <p className="text-gray-600 leading-relaxed mb-2">
              Remanufacturing gives those cartridges a second life. We replace worn parts and replenish the toner so the cartridge can be used again.
            </p>
            <p className="text-gray-600 leading-relaxed mb-2">
              Our Vadodara team can help you check compatibility and estimate how many pages a replacement cartridge will print.
            </p>
            <div className="mt-4 flex gap-3">
              <a href="/aboutus" className="inline-flex items-center px-3 sm:px-5 max-sm:min-h-12 py-2.5 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700">Read the full story</a>
              <a href="/contact" className="inline-flex items-center px-3 sm:px-5 max-sm:min-h-12 py-2.5 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:border-green-600 hover:text-green-700">Contact</a>
            </div>
          </div>
          <div>
            <div className="relative w-full aspect-[2/1] md:aspect-auto md:h-64 lg:h-72 rounded-lg overflow-hidden shadow-sm border border-gray-100">
              <Image src="/owern.jpg" alt="Ashmiti Enterprise" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
