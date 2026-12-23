"use client";

import React, { useState } from 'react';
import BecomeClientModal from '@/app/componets/becomeClientModal';
import { business } from '@/lib/business';

export default function ServiceCTA() {
  const [modalOpen, setModalOpen] = useState(false);
  const [defaultType, setDefaultType] = useState<'Consultation' | 'Service' | 'Product Enquiry' | ''>('');

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-10 text-center shadow-sm">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Need a Custom Solution?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            We can create a package that fits your specific business needs and budget
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
            <button
              onClick={() => { setDefaultType('Product Enquiry'); setModalOpen(true); }}
              className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              Request Custom Quote
            </button>
            <a
              href={business.phoneHref}
              className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-semibold hover:border-gray-400 transition-colors inline-flex items-center justify-center"
            >
              Call Now
            </a>
          </div>

          {/* Quick Contact */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div className="rounded-lg border border-gray-200 p-4">
              <div className="font-semibold text-gray-900 mb-1">Same Day Delivery</div>
              <div className="text-gray-600">For most items in stock</div>
            </div>
            <div className="rounded-lg border border-gray-200 p-4">
              <div className="font-semibold text-gray-900 mb-1">Flexible Terms</div>
              <div className="text-gray-600">Monthly, quarterly, or yearly</div>
            </div>
            <div className="rounded-lg border border-gray-200 p-4">
              <div className="font-semibold text-gray-900 mb-1">No Hidden Charges</div>
              <div className="text-gray-600">What we quote is what you pay</div>
            </div>
          </div>
        </div>
      </div>

      <BecomeClientModal open={modalOpen} onClose={() => setModalOpen(false)} defaultType={defaultType} />
    </section>
  );
}

