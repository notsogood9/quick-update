"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { business } from "@/lib/business";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDesktopServicesOpen, setIsDesktopServicesOpen] = useState(false);
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const pathname = usePathname();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  const openDesktopServices = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
    }
    setIsDesktopServicesOpen(true);
  };

  const delayedCloseDesktopServices = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setIsDesktopServicesOpen(false);
    }, 200);
  };

  // Services list with icons
  const services = [
    { 
      id: "remanufactured-cartridge", 
      name: "Ashmiti Remanufactured Cartridge",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      )
    },
     { 
      id: "printer-it-equipment", 
      name: "Printers, IT Equipment & Accessories",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
        </svg>
      )
    },
    { 
      id: "refurbished-products", 
      name: "Refurbished Products",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      )
    },
     { 
      id: "printer-amc", 
      name: "AMC Services",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )
    },
  ];

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/aboutus", label: "About" },
    { href: "/services", label: "Services", hasDropdown: true },
    { href: "/contact", label: "Contact" },
    { href: "/blog", label: "Blog" },
    { href: "/careers", label: "Careers" },
  ];

  return (
    <>
      <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-white/95 backdrop-blur-md shadow-md border-b border-gray-200" 
          : "bg-white/90 backdrop-blur-sm shadow-sm border-b border-gray-100"
      }`}
      role="navigation"
      aria-label="Main Navigation"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between">
          {/* Logo / Brand */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative flex items-center h-16 sm:h-20">
              <Image
                src="/hero.png"
                alt="Ashmiti Enterprise Logo"
                width={280}
                height={80}
                className="h-12 sm:h-16 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
                style={{ width: "auto" }}
                priority
              />
            </div>
          </Link>

          {/* Center menu - Desktop */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              link.hasDropdown ? (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={openDesktopServices}
                  onMouseLeave={delayedCloseDesktopServices}
                >
                  <Link
                    href="/services"
                    className={`relative px-4 py-2 text-gray-700 font-medium text-sm transition-all duration-200 hover:text-emerald-600 group ${
                      pathname?.includes("/services") ? "text-emerald-600 font-semibold" : ""
                    }`}
                  >
                    <span className="relative z-10 flex items-center gap-1">
                      Our Offerings
                      <svg 
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isDesktopServicesOpen ? "rotate-180" : ""
                        }`} 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </span>
                    <span className={`absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-600 transition-all duration-200 ${
                      pathname?.includes("/services") ? "w-full" : "group-hover:w-full"
                    }`}></span>
                  </Link>
                  {/* Desktop Dropdown */}
                  <div
                    onMouseEnter={openDesktopServices}
                    onMouseLeave={delayedCloseDesktopServices}
                    className={`absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-96 bg-white border border-gray-200 rounded-xl shadow-2xl z-50 transition-all duration-300 ${
                      isDesktopServicesOpen 
                        ? "opacity-100 visible pointer-events-auto translate-y-0" 
                        : "opacity-0 invisible pointer-events-none -translate-y-2"
                    }`}
                  >
                    {/* Arrow pointer */}
                    <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                      <div className="w-4 h-4 bg-white border-l border-t border-gray-200 rotate-45"></div>
                    </div>
                    
                    {/* Dropdown content */}
                    <div className="p-2">
                      {services.map((service, index) => {
                        const serviceLink = `/services/${service.id}`;
                        const isActive = pathname === serviceLink;
                        return (
                          <Link
                            key={index}
                            href={serviceLink}
                            className={`group flex items-start gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                              isActive
                                ? "bg-emerald-50 border border-emerald-200"
                                : "hover:bg-gray-50 border border-transparent"
                            }`}
                            onClick={() => setIsDesktopServicesOpen(false)}
                          >
                            {/* Icon */}
                            <div className={`flex-shrink-0 mt-0.5 ${
                              isActive 
                                ? "text-emerald-600" 
                                : "text-gray-400 group-hover:text-emerald-600"
                            } transition-colors duration-200`}>
                              {service.icon}
                            </div>
                            
                            {/* Text */}
                            <div className="flex-1 min-w-0">
                              <p className={`text-sm font-medium leading-snug ${
                                isActive
                                  ? "text-emerald-700"
                                  : "text-gray-700 group-hover:text-emerald-700"
                              } transition-colors duration-200`}>
                                {service.name}
                              </p>
                            </div>
                            
                            {/* Arrow indicator */}
                            <div className={`flex-shrink-0 mt-0.5 ${
                              isActive 
                                ? "text-emerald-600" 
                                : "text-gray-300 group-hover:text-emerald-600"
                            } transition-all duration-200 transform group-hover:translate-x-1`}>
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                              </svg>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                    
                    {/* Footer intentionally removed: 'View All Services' omitted per request */}
                  </div>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative px-4 py-2 text-gray-700 font-medium text-sm transition-all duration-200 hover:text-emerald-600 group"
                >
                  <span className="relative z-10">{link.label}</span>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-600 transition-all duration-200 group-hover:w-full"></span>
                </Link>
              )
            ))}
          </div>

          {/* Right side actions - Desktop */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href={business.phoneHref}
              className="inline-flex items-center px-6 py-2.5 bg-emerald-600 text-white text-sm font-medium rounded-lg hover:bg-emerald-700 transition-all duration-200 shadow-sm hover:shadow-md"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span>Get Support</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              type="button"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
              aria-label="Toggle menu"
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center rounded-lg p-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-colors duration-200"
            >
              <svg
                className={`h-6 w-6 transition-transform duration-200 ${isOpen ? 'rotate-90' : ''}`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {isOpen ? (
                  <path d="M18 6L6 18M6 6l12 12" />
                ) : (
                  <>
                    <path d="M3 6h18" />
                    <path d="M3 12h18" />
                    <path d="M3 18h18" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed inset-0 z-40 transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          onClick={() => setIsOpen(false)}
          className="absolute inset-0 bg-black/20 backdrop-blur-sm"
        />

        {/* Mobile Menu Panel */}
        <div
          className={`absolute top-0 left-0 right-0 max-h-[100dvh] overflow-y-auto bg-white shadow-xl border-b border-gray-100 transform transition-transform duration-300 ease-out ${
            isOpen ? "translate-y-0" : "-translate-y-full"
          }`}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
            <Image
              src="/hero.png"
              alt="Ashmiti Enterprise Logo"
              width={200}
              height={60}
              style={{ width: "auto" }}
              className="h-10 w-auto object-contain"
              priority
            />
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors duration-200"
              aria-label="Close menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Navigation Links */}
          <div className="px-4 py-2">
            <nav className="space-y-1">
              {navLinks.map((link) => (
                link.hasDropdown ? (
                  <div key={link.href} className="space-y-1">
                    <Link
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center justify-between px-4 py-3 text-gray-700 font-medium rounded-lg hover:bg-gray-50 hover:text-emerald-600 transition-colors duration-200"
                    >
                      <span>{link.label}</span>
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                    {/* Mobile Services Dropdown */}
                    <div className="pl-4 space-y-1">
                      {services.map((service, index) => {
                        const serviceLink = `/services/${service.id}`;
                        return (
                          <Link
                            key={index}
                            href={serviceLink}
                            onClick={() => setIsOpen(false)}
                            className="flex items-center gap-3 px-4 py-2.5 text-gray-600 text-sm rounded-lg hover:bg-emerald-50 hover:text-emerald-700 transition-colors duration-200"
                          >
                            <div className="text-emerald-600">
                              {service.icon}
                            </div>
                            <span className="flex-1">{service.name}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-between px-4 py-3 text-gray-700 font-medium rounded-lg hover:bg-gray-50 hover:text-emerald-600 transition-colors duration-200"
                  >
                    <span>{link.label}</span>
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                )
              ))}
            </nav>

            {/* Contact Section */}
            <div className="mt-4 pt-4 border-t border-gray-200">
              <a
                href={business.phoneHref}
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center w-full px-4 py-3 bg-emerald-600 text-white text-sm font-medium rounded-lg hover:bg-emerald-700 transition-colors duration-200"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Get Support
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
    </>
  );
}
