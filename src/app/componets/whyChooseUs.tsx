"use client";

import React, { useEffect, useRef, useState } from 'react';

const benefits = [
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Sustainable",
    description: "Eco-friendly solutions that reduce waste with responsible CPCB-authorized e-waste handling.",
    gradient: "from-emerald-600 to-green-700",
    iconBg: "bg-emerald-600",
    borderColor: "border-gray-200",
    hoverBorder: "hover:border-emerald-500"
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Cost-Savings",
    description: "Exchange remanufacture model lowers TCO versus frequent refills and part replacements.",
    gradient: "from-amber-600 to-orange-700",
    iconBg: "bg-amber-600",
    borderColor: "border-gray-200",
    hoverBorder: "hover:border-amber-500"
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "Quality & Reliable",
    description: "OEM-equivalent yield with fresh internals, tested for clear, consistent output.",
    gradient: "from-blue-600 to-indigo-700",
    iconBg: "bg-blue-600",
    borderColor: "border-gray-200",
    hoverBorder: "hover:border-blue-500"
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: "Experience & Trust",
    description: "Since 2002, serving MNCs, PSUs and 2000+ local clients with dependable support.",
    gradient: "from-purple-600 to-violet-700",
    iconBg: "bg-purple-600",
    borderColor: "border-gray-200",
    hoverBorder: "hover:border-purple-500"
  }
];

export default function WhyChooseUs() {
  const [isVisible, setIsVisible] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const currentSection = sectionRef.current;
    if (currentSection) {
      observer.observe(currentSection);
    }

    return () => {
      if (currentSection) {
        observer.unobserve(currentSection);
      }
    };
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-gradient-to-br from-slate-50 via-blue-50/30 to-emerald-50/20 relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `radial-gradient(circle at 2px 2px, rgb(0 0 0) 1px, transparent 0)`,
        backgroundSize: '48px 48px'
      }}></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="text-sm font-accent font-medium text-emerald-700 bg-emerald-50 px-5 py-2.5 rounded-full mb-6 inline-block border border-emerald-100">
            Why Choose Us
          </span>
          <h2 className="text-4xl sm:text-5xl font-heading font-bold text-gray-800 mb-6 leading-tight">
            Being Honest With our clients
          </h2>
          <div className="flex gap-2 mb-6 justify-center">
            <div className="w-12 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full opacity-60"></div>
            <div className="w-12 h-1 bg-gradient-to-r from-emerald-400 to-green-400 rounded-full opacity-60"></div>
            <div className="w-12 h-1 bg-gradient-to-r from-amber-400 to-orange-400 rounded-full opacity-60"></div>
          </div>
          <p className="text-lg font-sans text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Why choose us? We combine sustainability, cost-effectiveness, quality, and dedicated support to deliver exceptional value.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className={`group p-8 bg-white/80 backdrop-blur-sm rounded-3xl border border-gray-100 hover:border-gray-200 hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-500 transform hover:-translate-y-2 cursor-pointer ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{
                transitionDelay: `${index * 100}ms`
              }}
              onClick={() => setActive(benefit.title)}
              role="button"
              aria-expanded={active === benefit.title}
            >
              <div className="flex flex-col items-center text-center space-y-5">
                <div className={`flex-shrink-0 w-20 h-20 ${benefit.iconBg} bg-opacity-10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-all duration-300`}>
                  <div className={`${benefit.iconBg} bg-opacity-100 p-3 rounded-xl`}>
                    {benefit.icon}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-heading font-semibold text-gray-800 mb-3 transition-colors duration-300">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 text-base font-sans leading-relaxed">
                    {benefit.description}
                  </p>
                  <a href={`#why-${benefit.title.toLowerCase().replace(/[^a-z]+/g,'-')}`} className="mt-3 inline-flex items-center text-emerald-700 hover:text-emerald-800 font-medium text-sm">
                    Learn more
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Expandable Details */}
        <div className="mt-16 space-y-6">
          {benefits.map((b, i) => (
            <div key={i} id={`why-${b.title.toLowerCase().replace(/[^a-z]+/g,'-')}`} className={`rounded-2xl border border-gray-200 bg-white p-6 transition-all ${active === b.title ? 'block' : 'hidden'}`}>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">{b.title}</h4>
              <p className="text-gray-700 leading-relaxed">
                {b.title === 'Cost-Savings' && 'Refills often fail after 2–3 cycles due to wear on drums, PCRs and blades, adding >₹250 per part. Our exchange remanufacture program replaces internals up front to control IT costs and deliver higher page yields.'}
                {b.title === 'Sustainable' && 'We extend cartridge life via remanufacturing and send non-reusable parts to CPCB-authorized e-waste remanufacturers for responsible material recovery.'}
                {b.title === 'Experience & Trust' && 'Serving since 2002: 45+ MNCs (10+ central contracts), 2000+ local clients, and a dedicated 15+ member team across multiple states.'}
                {b.title === 'Quality & Reliable' && 'OEM-equivalent yield with premium toner and fresh components; each cartridge is test-printed to ensure clear, consistent output.'}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className={`mt-20 text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{transitionDelay: '900ms'}}>
          <p className="text-lg font-heading font-medium text-gray-700 mb-6">
            Ready to experience the difference?
          </p>
          <a
            href="/contact"
            className="inline-flex items-center px-10 py-4 bg-gradient-to-r from-emerald-500 to-green-500 text-white font-accent font-medium rounded-full hover:from-emerald-600 hover:to-green-600 transform hover:scale-105 transition-all duration-300 shadow-lg shadow-emerald-200 hover:shadow-xl hover:shadow-emerald-300 group"
          >
            Get Started Today
            <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

