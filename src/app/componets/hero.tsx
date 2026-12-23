"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useCallback, useRef } from "react";

const SLIDES = [
  {
    id: 1,
    image: "/slider/printer.jpg",
    alt: "Printer Rental Services",
    top: "Based in Vadodara since 2002",
    big: "Office Printer Rentals in Gujarat",
    subtitle:
      "Choose a printer or copier based on your monthly page count, paper size and colour printing needs.",
    primary: { label: "Explore Printers", href: "/services/printer-it-equipment" },
    secondary: { label: "Get a Quote", href: "/contact" },

  },
  {
    id: 2,
    image: "/slider/office.jpg",
    alt: "IT Maintenance Services",
    top: "Annual maintenance contracts",
    big: "Computer & Printer Maintenance in Gujarat",
    subtitle:
      "Keep your printers, desktops and laptops running with scheduled servicing and repair support.",
    primary: { label: "Explore Plans", href: "/services/printer-amc" },
    secondary: { label: "Get a Quote", href: "/contact" },

  },
  {
    id: 3,
    image: "/slider/pc.jpg",
    alt: "Corporate PCs & Laptops",
    top: "Office computers",
    big: "Rent or Buy Desktops & Laptops in Gujarat",
    subtitle:
      "Equip a new team or upgrade existing workstations with rental and purchase options that fit your budget.",
    primary: { label: "Explore Devices", href: "/services/refurbished-products" },
    secondary: { label: "Get a Quote", href: "/contact" },

  },
  {
    id: 4,
    image: "/slider/cartridge.jpg",
    alt: "Cartridge Exchange",
    top: "Cartridge remanufacturing",
    big: "Toner Cartridge Exchange in Gujarat",
    subtitle:
      "Trade in an empty toner cartridge for a remanufactured one that fits your printer.",
    primary: { label: "View Cartridge Exchange", href: "/services/remanufactured-cartridge" },
    secondary: { label: "Get a Quote", href: "/contact" },

  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  
  
  // Swipe Logic Refs
  const touchStart = useRef<number | null>(null);
  const touchEnd = useRef<number | null>(null);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  // Auto-play
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, [nextSlide]);


  // Swipe Logic
  const minSwipeDistance = 50;
  
  const onTouchStart = (e: React.TouchEvent) => {
    touchEnd.current = null;
    touchStart.current = e.targetTouches[0].clientX;
  };
  
  const onTouchMove = (e: React.TouchEvent) => {
    touchEnd.current = e.targetTouches[0].clientX;
  };
  
  const onTouchEnd = () => {
    if (!touchStart.current || !touchEnd.current) return;
    const distance = touchStart.current - touchEnd.current;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    if (isLeftSwipe) nextSlide();
    if (isRightSwipe) prevSlide();
  };

  return (
    <section
      className="relative w-full min-h-[max(30rem,80svh)] sm:min-h-[760px] overflow-hidden bg-gray-900 font-sans group"
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      {/* 1. BACKGROUND LAYER */}
      <div className="absolute inset-0 z-0 select-none">
        {SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <div className="relative w-full h-full">
              {/* Added sizes prop for better mobile optimization */}
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={index === 0}
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 100vw"
                quality={85}
              />
              {/* Darker overlay on mobile for text readability */}
              <div className="absolute inset-0 bg-black/60 sm:bg-black/50" />
            </div>
          </div>
        ))}
      </div>

      {/* 2. CONTENT LAYER */}
      <div className="relative z-20 w-full min-h-[max(30rem,80svh)] sm:min-h-[760px] flex flex-col justify-center items-center px-4 md:px-12 text-center pt-[88px] pb-12 sm:pt-32 sm:pb-24">
        <div className="w-full max-w-6xl mx-auto flex flex-col items-center justify-center">
          
          {/* Top Tagline */}
          <div className="animate-fade-in mb-2 sm:mb-4">
            <span className="inline-block py-1 px-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-gray-100 font-medium tracking-wide text-[10px] sm:text-xs md:text-sm uppercase">
              {SLIDES[currentSlide].top}
            </span>
          </div>

          <div className="min-h-[2lh] sm:min-h-[120px] lg:min-h-[160px] flex items-center justify-center mb-4 sm:mb-6">
            <h1 className="text-white font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight drop-shadow-xl uppercase max-w-5xl">
              {SLIDES[currentSlide].big}
            </h1>
          </div>

          {/* Subtitle */}
          <p className="text-gray-200 text-[15px] sm:text-base md:text-xl max-w-full sm:max-w-2xl lg:max-w-3xl leading-relaxed drop-shadow-md animate-fade-in mb-4 sm:mb-10">
            {SLIDES[currentSlide].subtitle}
          </p>

          {/* BUTTONS SECTION */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto animate-fade-in">
            <Link
              href={SLIDES[currentSlide].primary.href}
              className="w-full sm:w-auto px-4 sm:px-6 min-h-12 py-3 sm:py-3.5 bg-[#1fa947] hover:bg-[#188a38] text-white font-bold text-sm sm:text-base rounded-lg transition-all duration-300 shadow-lg transform active:scale-95 sm:hover:-translate-y-1 flex items-center justify-center"
            >
              {SLIDES[currentSlide].primary.label}
            </Link>

            <Link
              href={SLIDES[currentSlide].secondary.href}
              className="w-full sm:w-auto px-4 sm:px-6 min-h-12 py-3 sm:py-3.5 bg-white/5 border border-white/40 backdrop-blur-sm text-white font-bold text-sm sm:text-base rounded-lg hover:bg-white hover:text-black transition-all duration-300 shadow-lg active:scale-95 flex items-center justify-center"
            >
              {SLIDES[currentSlide].secondary.label}
            </Link>
          </div>


        </div>
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 h-1 bg-white/10 w-full z-30">
        <div
          key={currentSlide}
          className="h-full bg-[#1fa947] animate-progress origin-left"
        ></div>
      </div>

      {/* Slide Indicators - Moved up slightly for mobile bottom bars */}
      <div className="absolute bottom-5 sm:bottom-8 left-1/2 -translate-x-1/2 flex gap-5 sm:gap-2 z-30">
        {SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`transition-all duration-300 relative max-sm:after:absolute max-sm:after:-inset-y-4 max-sm:after:-inset-x-2 rounded-full h-1.5 shadow-sm ${
              index === currentSlide
                ? "w-6 bg-[#1fa947]"
                : "w-1.5 bg-white/60 hover:bg-white"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* CSS Animations */}
      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fadeIn 0.8s ease-out forwards; }
        
        @keyframes progress {
          0% { width: 0%; }
          100% { width: 100%; }
        }
        .animate-progress { animation: progress 6000ms linear; }
        
        .animate-blink { animation: blink 1s step-end infinite; }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </section>
  );
}
