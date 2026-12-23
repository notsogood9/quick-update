"use client";

import React, { useState } from 'react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "What types of printers do you support?",
      answer: "We support all major printer brands including HP, Canon, Epson, Brother, and Xerox. Our services cover laser printers, inkjet printers, multifunction devices, and large format printers for both office and industrial use."
    },
    {
      question: "Do you provide service support?",
      answer: "Yes, we offer technical support during agreed service hours for all our clients. Our business hours are Monday–Saturday, 10:00 AM–6:00 PM. Sunday is closed."
    },
    {
      question: "What is included in your maintenance service?",
      answer: "Our maintenance service includes regular cleaning, software updates, preventive maintenance, toner/ink replacement, paper jam resolution, and performance optimization. We also provide detailed reports on your printing usage and costs."
    },
    {
      question: "How much can I save with your services?",
      answer: "On average, our clients save 30-50% on their printing costs through optimized equipment, bulk purchasing, and efficient maintenance. We provide detailed cost analysis and ROI reports to show your savings."
    },
    {
      question: "Do you offer equipment rental options?",
      answer: "Yes, we offer flexible rental options for printers and other office equipment. This includes short-term rentals for events, long-term leases, and upgrade options as your business grows."
    },
    {
      question: "What areas do you serve?",
      answer: "We provide services across India with special focus on major cities including Delhi, Mumbai, Bangalore, Chennai, Hyderabad, and Pune. We also offer remote support for clients in other locations."
    },
    {
      question: "How quickly can you respond to service requests?",
      answer: "We guarantee a 4-hour response time for critical issues and 24-hour response for non-critical requests. Our service level agreements ensure minimal downtime for your business operations."
    },
    {
      question: "Do you provide training for our staff?",
      answer: "Absolutely! We provide comprehensive training for your staff on printer operation, maintenance basics, troubleshooting common issues, and best practices for cost-effective printing."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-sm font-medium text-green-600 bg-green-50 px-3 py-1 rounded-full mb-3 inline-block">
            Help Center
          </span>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <div className="flex gap-2 mb-4 justify-center">
            <div className="w-8 h-1 bg-cyan-400"></div>
            <div className="w-8 h-1 bg-red-500"></div>
            <div className="w-8 h-1 bg-yellow-400"></div>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find answers to common questions about our printing services and solutions
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
              >
                <h3 className="text-lg font-semibold text-gray-900 pr-4">
                  {faq.question}
                </h3>
                <div className="flex-shrink-0">
                  <svg
                    className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </button>
              
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-6 pb-4">
                  <p className="text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <div className="bg-green-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Still have questions?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Our expert team is here to help. Contact us for personalized assistance with your printing needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-green-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors duration-200">
                Contact Support
              </button>
              <button className="border border-green-600 text-green-600 px-8 py-3 rounded-lg font-medium hover:bg-green-600 hover:text-white transition-colors duration-200">
                Schedule Consultation
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
