"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

type ShowcaseItem = {
  title: string;
  subtitle: string;
  images: { src: string; alt: string }[];
};

const SECTIONS: ShowcaseItem[] = [
  {
    title: "Refurbished Computers",
    subtitle: "Certified • Warranty • Ready-to-deploy",
    images: [
      { src: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=400&h=300&fit=crop&crop=center", alt: "Refurbished Desktop" },
      { src: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop&crop=center", alt: "Refurbished Laptop" },
      { src: "https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=400&h=300&fit=crop&crop=center", alt: "Computer Setup" },
    ],
  },
  {
    title: "Cartridge Recycling",
    subtitle: "Eco-friendly • Cost-efficient",
    images: [
      { src: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=300&fit=crop&crop=center", alt: "Printer Cartridge" },
      { src: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop&crop=center", alt: "Cartridge Collection" },
      { src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop&crop=center", alt: "Recycling Process" },
    ],
  },
  {
    title: "Printers & Website Support",
    subtitle: "Sales • Rentals • Managed Print",
    images: [
      { src: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400&h=300&fit=crop&crop=center", alt: "Office Printer" },
      { src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop&crop=center", alt: "Printing Documents" },
      { src: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=300&fit=crop&crop=center", alt: "IT Support" },
    ],
  },
];

function AutoCarousel({ images }: { images: { src: string; alt: string }[] }) {
  const [index, setIndex] = useState(0);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 2500);
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [index, images.length]);

  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div
        className="flex transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {images.map((img, i) => (
          <div key={i} className="min-w-full">
            <div className="relative w-full h-52 sm:h-64">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
                priority={i === 0}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1.5">
        {images.map((_, i) => (
          <span
            key={i}
            className={`h-1.5 w-4 rounded-full ${i === index ? "bg-green-600" : "bg-gray-300"}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function AutoShowcase() {
  return (
    <section className="py-14 bg-gradient-to-b from-white to-green-50/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-sm font-medium text-green-700 bg-green-50 px-3 py-1 rounded-full border border-green-100">Solutions Portfolio</span>
          <h2 className="mt-3 text-3xl font-bold text-gray-900">What we deliver</h2>
          <p className="mt-2 text-gray-600">Explore our core offerings—auto-advancing for a quick scan</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SECTIONS.map((s, idx) => (
            <div key={idx} className="group">
              <AutoCarousel images={s.images} />
              <div className="mt-4">
                <h3 className="text-lg font-semibold text-gray-900">{s.title}</h3>
                <p className="text-sm text-gray-600">{s.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


