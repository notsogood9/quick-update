"use client";

import React from 'react';

export default function WhatWeDo() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-sm font-medium text-green-600 bg-green-50 px-4 py-2 rounded-full mb-4 inline-block">What we do exactly</span>
          <h2 className="text-3xl font-bold text-gray-900">Reduce. Renew. Reuse.</h2>
        </div>

        <div className="space-y-5 text-gray-700 leading-relaxed max-w-3xl mx-auto">
          <p>At Ashmiti, we remanufacture cartridges with precision and care — offering them for sale or rental. Once used, we collect every empty cartridge provided against the filled ones, subject to the agreed exchange arrangement.</p>
          <p>Through this process, we address the e‑waste challenge with three key principles of sustainability:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Reduce</strong>: We minimize waste through cartridge remanufacturing by optimizing resources, extending product life, and reducing the need for new raw materials.</li>
            <li><strong>Renew</strong>: Preparing suitable cartridges for further use.</li>
            <li><strong>Reuse</strong>: Extending their life cycle to minimize waste.</li>
          </ul>
          <p>Ask our team about collection and disposal arrangements for cartridges that cannot be reused. Suitability for refilling depends on the condition of each cartridge.</p>

          <div className="bg-gray-50 border border-gray-200 rounded-xl p-5">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Our Belief</h3>
            <p className="mb-2">We are not just a brand that sells products — we are a brand that delivers service, reliability, and experience. We understand cartridges better because we’ve built our reputation on results and relationships.</p>
            <p className="mb-3">When you choose Ashmiti as your cartridge partner, you’re choosing consistent performance, environmental responsibility, and a trusted partner who ensures that both your printer and your company are happier, always.</p>
          </div>
        </div>
      </div>
    </section>
  );
}


