"use client";

import React, { useState } from 'react';
import BecomeClientModal from '@/app/componets/becomeClientModal';
import { business } from '@/lib/business';

export default function ServiceHeroCTA() {
  const [modalOpen, setModalOpen] = useState(false);
  const [defaultType, setDefaultType] = useState<'Consultation' | 'Service' | 'Product Enquiry' | ''>('');

  return (
    <>
      <div className="mt-6 flex flex-col sm:flex-row gap-3">
        <button
          onClick={() => { setDefaultType('Product Enquiry'); setModalOpen(true); }}
          className="inline-flex items-center justify-center px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition"
        >
          Get a Quote
        </button>

        <a
          href={business.phoneHref}
          className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-gray-800 rounded-lg font-semibold hover:border-gray-400 transition"
        >
          Call Now
        </a>
      </div>

      <BecomeClientModal open={modalOpen} onClose={() => setModalOpen(false)} defaultType={defaultType} />
    </>
  );
}
