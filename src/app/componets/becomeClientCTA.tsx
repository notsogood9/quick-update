"use client";

import React, { useState } from 'react';
import BecomeClientModal from './becomeClientModal';

export default function BecomeClientCTA() {
  const [open, setOpen] = useState(false);
  return (
    <section className="py-16 bg-gradient-to-r from-green-600 to-emerald-600 text-white text-center">
      <div className="max-w-5xl mx-auto px-4">
        <h3 className="text-3xl font-bold mb-3">Become Our Client</h3>
        <p className="text-white/90 mb-6">Let’s start with a quick form and schedule your call.</p>
        <button 
          suppressHydrationWarning
          onClick={()=>setOpen(true)} 
          className="px-6 py-3 bg-white text-green-700 font-semibold rounded-lg hover:bg-gray-100"
        >
          Open Form
        </button>
      </div>
      <BecomeClientModal open={open} onClose={()=>setOpen(false)} />
    </section>
  );
}


