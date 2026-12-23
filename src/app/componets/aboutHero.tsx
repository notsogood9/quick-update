"use client";

import React from "react";
import Link from "next/link";
import SocialLinks from "./SocialLinks";

export default function AboutHero() {
  return (
    <section className="relative bg-gray-50 pt-24 pb-7 lg:pt-28 lg:pb-10 overflow-hidden">
      
      {/* Decorative Background Elements (Subtle Tech Dots) */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 hidden lg:block">
        <svg width="404" height="404" fill="none" viewBox="0 0 404 404" aria-hidden="true" className="text-gray-200 opacity-50">
          <defs>
            <pattern id="8b1b5f72-e944-4457-8679-d698920986e1" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <rect x="0" y="0" width="4" height="4" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="404" height="404" fill="url(#8b1b5f72-e944-4457-8679-d698920986e1)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-sm text-gray-500 mb-8 font-medium tracking-wide uppercase">
          <Link href="/" className="hover:text-green-700 transition-colors">Home</Link>
          <span className="text-gray-300">/</span>
          <span className="text-gray-900">About Us</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT CONTENT (Text) - Spans 7 cols on desktop */}
          <div className="lg:col-span-7 flex flex-col order-2 lg:order-1">
            
            {/* Tagline Badge */}
            <div className="inline-flex self-start items-center gap-2 px-3 py-1 rounded-full bg-green-100 text-green-800 text-xs font-bold tracking-wider uppercase mb-6">
              <span className="w-2 h-2 rounded-full bg-green-600"></span>
              Since 2002
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-[1.1] mb-6">
              Your Infrastructure. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-green-800">
                Our Responsibility.
              </span>
            </h1>

            {/* Introduction */}
            <p className="text-lg text-gray-600 leading-relaxed mb-8 max-w-2xl">
              Ashmiti Enterprise has evolved from a printing cost-solution provider into a comprehensive IT infrastructure partner. We bridge the gap between 
              <strong className="text-gray-900"> operational efficiency</strong> and 
              <strong className="text-gray-900"> sustainable practices</strong> for enterprise clients.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 rounded-lg bg-gray-900 text-white text-sm font-bold uppercase tracking-widest hover:bg-green-700 hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-gray-900/20"
              >
                Contact Us
              </Link>
              <Link 
                href="/services#our-offerings"
                className="inline-flex items-center justify-center px-8 py-4 rounded-lg border-2 border-gray-200 text-gray-900 text-sm font-bold uppercase tracking-widest hover:border-gray-900 hover:bg-gray-50 transition-colors duration-300"
              >
                Our Services
              </Link>
            </div>

            {/* Social Links */}
            <div className="mt-8 pt-6 border-t border-gray-200 flex flex-wrap items-center gap-4">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Connect with us</span>
              <SocialLinks variant="light" />
            </div>
          </div>

          {/* RIGHT CONTENT (Visual) - Spans 5 cols on desktop */}
          <div className="lg:col-span-5 relative order-1 lg:order-2">
            
            {/* Main Video Container */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/5] lg:aspect-[3/4] group">
              <div className="absolute inset-0 bg-gray-900/10 z-10 group-hover:bg-transparent transition-colors duration-500"></div>
              <video
                src="/aboutImages/heroVideoOfAbout.mp4"
                className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
                autoPlay loop preload="metadata"
                muted
                
                playsInline
              />
              {/* Overlay Gradient at bottom for depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80 z-10"></div>
            </div>

            {/* Service Badge (Fixed Position) */}
            <div className="absolute -bottom-10 left-4 right-4 sm:left-auto sm:right-auto sm:-left-12  z-20">
              <div className="bg-white p-4 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] flex items-center gap-4 border border-gray-100 max-w-sm mx-auto sm:mx-0">
                {/* Icon Container */}
                <div className="bg-green-50 w-12 h-12 rounded-lg flex items-center justify-center shrink-0 text-green-600">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                
                {/* Text Content */}
                <div>
                  <h4 className="text-gray-900 font-bold text-sm leading-tight">Printing & IT</h4>
                  <p className="text-xs text-gray-500 mt-1 leading-snug font-medium">
                    Equipment, cartridges and service.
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