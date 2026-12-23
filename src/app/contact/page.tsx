"use client";

import React from 'react';
import EnquiryForm from '@/app/componets/EnquiryForm';
import SocialLinks from '@/app/componets/SocialLinks';
import { business, mapUrl } from '@/lib/business';
import Link from 'next/link';


export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white to-blue-50/30">
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="text-sm text-gray-500 mb-8">
            <Link href="/" className="hover:text-gray-700">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-700">Contact</span>
          </div>

          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl font-heading font-bold text-gray-800 mb-6 leading-tight">
              Contact Ashmiti Enterprise
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              Have questions about our services? Need technical support? We&apos;re here to help.
              Reach out to us and we&apos;ll respond as quickly as possible.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mb-16">
            {/* Phone */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
              <div className="w-14 h-14 bg-emerald-50 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="text-xl font-heading font-semibold text-gray-800 mb-2">Call Us</h3>
              <p className="text-gray-600 mb-3">{business.hoursNote}</p>
              <a href="tel:+919824541183" className="text-emerald-600 font-medium hover:text-emerald-700 block mb-1">
                +91 98245 41183
              </a>
              <a href="tel:+919824541188" className="text-emerald-600 font-medium hover:text-emerald-700 block">
                +91 98245 41188
              </a>
            </div>

            {/* Email */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
              <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-heading font-semibold text-gray-800 mb-2">Email Us</h3>
              <p className="text-gray-600 mb-3">Send us your requirements</p>
              <a href="mailto:sales@ashmitienterprise.com" className="text-blue-600 font-medium hover:text-blue-700 block mb-1">
                sales@ashmitienterprise.com
              </a>
              <a href="mailto:info@ashmitienterprise.com" className="text-blue-600 font-medium hover:text-blue-700 block">
                info@ashmitienterprise.com
              </a>
            </div>

            {/* Location */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
              <div className="w-14 h-14 bg-purple-50 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-heading font-semibold text-gray-800 mb-2">Visit Us</h3>
              <p className="text-gray-600 mb-3">Our Head Office</p>
              <p className="text-gray-700 font-medium leading-relaxed">
                Ashmiti Enterprise,<br />
                {business.streetAddress},<br />{business.locality} - {business.postalCode}, {business.region}
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-sm border border-gray-100">
              <h2 className="text-2xl font-heading font-bold text-gray-800 mb-6">Send us a Message</h2>
              <EnquiryForm source="Contact page" />
            </div>

            {/* Additional Info */}
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-3xl p-8 border border-emerald-100">
                <h3 className="text-xl font-heading font-bold text-gray-800 mb-4">Quick Support</h3>
                <p className="text-gray-600 mb-6">
                  Need immediate assistance? Our support team is ready to help you with any technical issues or questions.
                </p>
                <a
                  href={business.phoneHref}
                  className="inline-flex items-center px-6 py-3 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 transition-colors duration-200"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Call Now: {business.phone}
                </a>
              </div>

              <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                <h3 className="text-xl font-heading font-bold text-gray-800 mb-3">Connect With Us</h3>
                <p className="text-gray-600 mb-4 text-sm">Reach out to Ashmiti Enterprise on WhatsApp or follow our social channels.</p>
                <SocialLinks variant="light" />
              </div>

              <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                <h3 className="text-xl font-heading font-bold text-gray-800 mb-4">Business Hours</h3>
                <p className="text-gray-600">{business.hoursNote}</p>
              </div>

              <div className="bg-white rounded-3xl p-8 border border-blue-100">
                <h3 className="text-xl font-heading font-bold text-gray-800 mb-4">Service Areas</h3>
                <p className="text-gray-600 mb-4">
                  We provide services across multiple states in India including:
                </p>
                <div className="flex flex-wrap gap-2">{["Maharashtra", "Gujarat", "Karnataka", "Delhi NCR", "Tamil Nadu", "Rajasthan"].map(state => <span key={state} className="rounded-full bg-blue-50 px-3 py-1 text-sm">{state}</span>)}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <p className="text-center pb-4"><a href={mapUrl} target="_blank" rel="noopener noreferrer" className="text-emerald-800 underline">Open address in Google Maps</a></p>
      {/* Map Section */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-bold text-gray-800 mb-4">Find Us on Map</h2>
            <p className="text-gray-600">Visit our office for in-person consultations</p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-200" style={{ height: '500px' }}>
            <iframe 
              src={`https://maps.google.com/maps?q=${encodeURIComponent(`${business.name}, ${business.streetAddress}, ${business.locality} ${business.postalCode}`)}&output=embed`}
              width="100%"
              height="100%"
              style={{ border: 'none', display: 'block' }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ashmiti Enterprise location in Vadodara"
            />
          </div>
        </div>
      </section>

      {/* Quote Modal */}
      
    </div>
  );
}
