"use client";
import Image from "next/image";

import React, { useState, useEffect, useRef } from "react";

interface IndustriesProps {
  /** Tailwind color class used for controls (e.g. 'green-600', 'blue-500') */
  themeColor?: string;
}

export default function Industries({ themeColor = "green-600" }: IndustriesProps) {
  const industries = [
    {
      title: "Retail & Supermarkets",
      img: "https://images.unsplash.com/photo-1561715276-a2d087060f1d?auto=format&fit=crop&w=1600&q=80",
      description:
        "Smart printing systems designed for billing counters, POS stations, and inventory management.",
    },
    {
      title: "Oil & Gas Corporations",
      img: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1600&q=80",
      description:
        "Printer and computer support for site offices and operations teams.",
    },
    {
      title: "Educational Institutions",
      img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1600&q=80",
      description:
        "Reliable and affordable printing solutions for schools, colleges, and universities.",
    },
    {
      title: "Hotels & Hospitality",
      img: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=80",
      description:
        "Printing and IT support for reception desks, reservations and billing.",
    },
    {
      title: "Hospitals & Healthcare",
      img: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1600&q=80",
      description:
        "Mission-critical printing solutions for labs, admissions, and medical records.",
    },
    {
      title: "Banks & Financial Services",
      img: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=1600&q=80",
      description:
        "Printing support for branch offices, account statements and customer forms.",
    },
  ];

  const totalItems = industries.length;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const isUserInteracting = useRef(false);
  const minSwipeDistance = 50; // px

  // 🔹 RESPONSIVE ITEMS PER VIEW
  useEffect(() => {
    const updateItemsPerView = () => {
      if (window.innerWidth < 640) {
        setItemsPerView(1); // Mobile
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2); // Tablet
      } else {
        setItemsPerView(3); // Desktop
      }
    };

    updateItemsPerView();
    window.addEventListener("resize", updateItemsPerView);

    return () => window.removeEventListener("resize", updateItemsPerView);
  }, []);

  // 🔹 AUTO SCROLL (FIXED FOR MOBILE)
  useEffect(() => {
    const interval = setInterval(() => {
      if (isUserInteracting.current) return;
      setCurrentIndex((prev) =>
        prev + 1 > totalItems - itemsPerView ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [totalItems, itemsPerView]);

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev + 1 > totalItems - itemsPerView ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev - 1 < 0 ? totalItems - itemsPerView : prev - 1
    );
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    isUserInteracting.current = true;
    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = null;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    isUserInteracting.current = false;
    if (touchStartX.current === null || touchEndX.current === null) return;
    const delta = touchStartX.current - touchEndX.current;
    if (Math.abs(delta) > minSwipeDistance) {
      if (delta > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <section className="py-10 sm:py-20 bg-gray-50">
      {/* HEADER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-6 sm:mb-7">
        <h2 className="text-4xl font-bold text-gray-900 text-center">
          Industries We Serve
        </h2>
        <p className="text-lg text-gray-600 text-center mt-3 max-w-3xl mx-auto">
          From billing counters to school offices, each workplace has different printing needs.
        </p>
      </div>

      {/* SLIDER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <div
          className="overflow-hidden"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
            }}
          >
            {industries.map((industry, index) => (
              <div
                key={index}
                className={`flex min-w-0 shrink-0 sm:px-4 ${
                  itemsPerView === 1
                    ? "w-full"
                    : itemsPerView === 2
                    ? "w-1/2"
                    : "w-1/3"
                }`}
              >
                <div className="w-full bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-200">
                  <div className="relative h-40 sm:h-48 w-full overflow-hidden">
                    <Image fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      src={industry.img}
                      alt={industry.title}
                      className="w-full h-full object-cover hover:scale-110 transition duration-500"
                    />
                  </div>
                  <div className="p-4 sm:p-5">
                    <h3 className="text-2xl font-semibold text-gray-900 mb-1">
                      {industry.title}
                    </h3>
                    <p className="text-gray-600 text-base leading-relaxed">
                      {industry.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* NAV BUTTONS */}
        <button
          onClick={prevSlide}
          className={`flex absolute left-2 top-1/2 -translate-y-1/2 bg-${themeColor} text-white shadow-lg rounded-full p-2 md:p-3 hover:bg-${themeColor.replace(/-600$|-[0-9]{3}$/,'-700')} z-10`}
          aria-label="Previous slide"
        >
          ‹
        </button>
        <button
          onClick={nextSlide}
          className={`flex absolute right-2 top-1/2 -translate-y-1/2 bg-${themeColor} text-white shadow-lg rounded-full p-2 md:p-3 hover:bg-${themeColor.replace(/-600$|-[0-9]{3}$/,'-700')} z-10`}
          aria-label="Next slide"
        >
          ›
        </button>

        {/* DOTS */}
        <div className="flex justify-center mt-4 space-x-2">
          {Array.from(
            { length: Math.max(1, totalItems - itemsPerView + 1) },
            (_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`w-3 h-3 rounded-full ${
                  i === currentIndex ? `bg-${themeColor}` : "bg-gray-400"
                } focus:outline-none`}
              />
            )
          )}
        </div>
      </div>
    </section>
  );
}
