"use client";

import React, { useEffect, useState } from "react";

const AUTO_DELAY = 2500;

const milestones = [
  {
    year: "2002",
    title: "Founded in Vadodara",
    description:
      "Began as a cartridge remanufacturing specialist focused on quality and sustainability.",
    gradient: "from-blue-500 to-blue-600",
  },
  {
    year: "2009",
    title: "Expanded in Gujarat",
    description: "Grew into Ahmedabad, Surat, Anand, Jamnagar, and Valsad.",
    gradient: "from-green-500 to-emerald-600",
  },
  {
    year: "2012",
    title: "Diversified to Rentals",
    description:
      "Added Printer & IT Equipment Rental Services — cost-effective and maintenance-free.",
    gradient: "from-purple-500 to-purple-600",
  },
  {
    year: "2014",
    title: "Serving PSUs & MNCs",
    description:
      "Began catering to PSUs and MNCs; long-term partnerships established.",
    gradient: "from-orange-500 to-orange-600",
  },
  {
    year: "2017",
    title: "Multi-State Operations",
    description: "Strengthened service networks across regions.",
    gradient: "from-cyan-500 to-cyan-600",
  },
  {
    year: "2024",
    title: "Continuing Business Support",
    description:
      "Continued development of printing, cartridge and IT services.",
    gradient: "from-red-500 to-pink-600",
  },
];

export default function TimelineSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % milestones.length);
    }, AUTO_DELAY);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 bg-gray-50 overflow-hidden">
      <div className="text-center mb-10">
        <span className="text-sm px-5 py-2.5 rounded-full bg-green-600 text-white shadow">
          Our Journey
        </span>

        <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mt-4">
          Company Timeline
        </h2>

        <p className="text-gray-600 mt-3 max-w-xl mx-auto text-lg">
          Printing and IT services since 2002.
        </p>
      </div>

      {/* Slider */}
      <div className="relative max-w-8xl mx-auto">
        {/* THREAD LINE (desktop) */}
        <div className="hidden lg:block absolute left-0 right-0 top-1/2 -translate-y-1/2 h-0.5 bg-gray-900 z-0" />

        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {milestones.map((item, i) => (
            <div
              key={i}
              className="w-full flex-none flex justify-center px-4"
            >
              <div className="w-full max-w-[320px] bg-white rounded-2xl shadow-xl border p-6 relative z-10">
                {/* THREAD DOT (desktop, left center) */}
                <div className="hidden lg:flex items-center absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 z-20">
                  <div className={`${i === index ? 'w-4 h-4 rounded-full bg-white border-4 border-green-100 shadow-lg flex items-center justify-center' : 'w-4 h-4 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center'}`}> 
                    <span className={`${i === index ? 'w-2 h-2 rounded-full bg-green-600 animate-pulse' : 'w-2 h-2 rounded-full bg-gray-300'}`} />
                  </div>
                </div>
                <div
                  className={`text-3xl font-bold bg-gradient-to-r ${item.gradient} bg-clip-text text-transparent`}
                >
                  {item.year}
                </div>

                <h3 className="text-xl font-bold text-gray-900 mt-2">
                  {item.title}
                </h3>

                <p className="text-gray-600 mt-2 leading-relaxed">
                  {item.description}
                </p>

                {/* THREAD DOT (desktop) */}
                
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}