"use client";

import React from 'react';

// 1. Define Card Data
const highlights = [
  {
    key: 'trust', // Unique key
    title: '20+ Years of Trust',
    description: 'A legacy of reliability and excellence since 2002, serving diverse industries with unwavering commitment to quality.',
    color: { from: 'blue', to: 'purple' },
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="h-8 w-8">
        <path fillRule="evenodd" d="M11.48 2.037a.75.75 0 0 1 .54 0l7.5 2.813a.75.75 0 0 1 .48.702V11.2c0 2.495-1.203 4.84-3.232 6.392-1.86 1.418-4.2 2.408-5.81 2.937a.75.75 0 0 1-.456 0c-1.61-.53-3.95-1.519-5.81-2.937C3.14 16.04 1.938 13.695 1.938 11.2V5.552a.75.75 0 0 1 .48-.702l7.5-2.813ZM16.28 9.28a.75.75 0 1 0-1.06-1.06L11 12.44 9.28 10.72a.75.75 0 1 0-1.06 1.06l2 2a.75.75 0 0 0 1.06 0l5-5Z" clipRule="evenodd"/>
      </svg>
    ),
    checkmarkIcon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="white" className="w-4 h-4">
        <path fillRule="evenodd" d="M16.704 4.043a1 1 0 0 1 .318 1.442l-7.5 10.5a1 1 0 0 1-1.444.318l-5-3.5a1 1 0 1 1 1.088-1.543l4.313 3.019 6.843-9.58a1 1 0 0 1 1.442-.318Z" clipRule="evenodd" />
      </svg>
    ),
  },
  {
    key: 'eco', // Unique key
    title: 'Eco‑Friendly Solutions',
    description: 'Committed to sustainability through innovative recycling and refilling programs that reduce environmental impact.',
    color: { from: 'green', to: 'emerald' },
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="h-8 w-8">
        <path fillRule="evenodd" d="M11.54 22.353l-1.09-1.09a.75.75 0 0 1 0-1.06L16.29 14l-5.84-5.84a.75.75 0 0 1 1.06-1.06l6.5 6.5a.75.75 0 0 1 0 1.06l-6.5 6.5a.75.75 0 0 1-1.06 0Z" clipRule="evenodd" />
        <path d="M11.54 22.353L3.84 14.653a.75.75 0 0 1 0-1.06l6.5-6.5a.75.75 0 0 1 1.06 0l6.5 6.5a.75.75 0 0 1 0 1.06l-7.69 7.69a.75.75 0 0 1-1.06 0Z" />
      </svg>
    ),
    checkmarkIcon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="white" className="w-4 h-4">
        <path fillRule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM6.2 12.2l2.6 1.8 4.2-4.6a.75.75 0 0 1 1.08 1.04l-4.75 5.25a.75.75 0 0 1-1.08-.04l-3.1-2.1a.75.75 0 1 1 .96-1.16Z" clipRule="evenodd" />
      </svg>
    ),
  },
  {
    key: 'india', // Unique key
    title: 'Pan‑India Clientele',
    description: 'Serving a diverse range of satisfied clients across the nation with consistent quality and reliable support.',
    color: { from: 'purple', to: 'pink' },
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="h-8 w-8">
        <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm6.972 9a7.477 7.477 0 0 0-1.722-3.724A12.732 12.732 0 0 1 18.87 11.25h.102Zm-1.34 1.5A11.232 11.232 0 0 1 16.5 17.9a7.476 7.476 0 0 0 2.164-4.65h-1.032ZM14.93 6.1a9.68 9.68 0 0 0-1.43-2.283 7.468 7.468 0 0 0-3 0A9.681 9.681 0 0 0 9.07 6.1c.75.166 1.548.262 2.43.262.882 0 1.68-.096 2.43-.262Zm-5.36 11.8a9.676 9.676 0 0 0 4.86 0 9.681 9.681 0 0 0 1.43-2.283c-.75-.166-1.548-.262-2.43-.262-.882 0-1.68.096-2.43.262a9.68 9.68 0 0 0 1.43 2.283ZM5.5 12.75c.103 1.78.77 3.415 1.87 4.65A11.232 11.232 0 0 1 7.5 12.75H5.5Zm.63-1.5h1.032A11.232 11.232 0 0 1 7.5 6.1a7.476 7.476 0 0 0-1.37 5.15Zm10.37 0A11.232 11.232 0 0 1 16.5 6.1a7.476 7.476 0 0 0-2.164 5.15h2.164Zm-6.03 0A9.681 9.681 0 0 0 9.07 6.1 9.681 9.681 0 0 0 7.64 11.25h3.83Zm1.32 1.5h-3.83a9.681 9.681 0 0 0 1.43 5.15 9.681 9.681 0 0 0 1.43-5.15ZM12 4.35c.498 0 1.27.889 1.86 2.468-.598.08-1.217.124-1.86.124-.643 0-1.262-.044-1.86-.124C10.73 5.239 11.502 4.35 12 4.35Zm0 15.3c-.498 0-1.27-.889-1.86-2.468.598-.08 1.217-.124 1.86-.124.643 0 1.262.044 1.86.124-.59 1.579-1.362 2.468-1.86 2.468Z" clipRule="evenodd"/>
      </svg>
    ),
    checkmarkIcon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="white" className="w-4 h-4">
        <path d="M11.96 15.186c-2.31 1.76-5.264 1.76-7.574 0-1.155-.88-1.83-2.062-1.83-3.374 0-1.312.675-2.494 1.83-3.374 2.31-1.76 5.264-1.76 7.574 0 1.155.88 1.83 2.062 1.83 3.374 0 1.312-.675 2.494-1.83 3.374ZM10 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12Z" />
      </svg>
    ),
  },
];

export default function KeyHighlights() {
  return (
    <section 
      className="relative w-full bg-gradient-to-br from-gray-50 via-white to-blue-50/50 overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50/50 to-purple-50/50"></div>
        <div className="absolute inset-0 pattern-dots opacity-40" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cg fill='%23e0f2f1' fill-opacity='0.5'%3E%3Cpath d='M0 0h40v40H0zM40 40h40v40H40z'/%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '80px 80px',
            backgroundPosition: '0 0, 40px 40px'
        }}></div>
      </div>
      
      {/* Main Content Container */}
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:py-24">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block">
            <span className="text-sm font-semibold text-blue-600 bg-blue-100 px-4 py-2 rounded-full mb-4 inline-block">
              Why Choose Us
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 bg-clip-text text-transparent mb-2 pb-2">
            Key Highlights
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover what makes Ashmiti Enterprise the trusted choice for businesses nationwide
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* 2. Map over the data array to generate the cards */}
          {highlights.map((item) => (
            <div 
              key={item.key} // 3. Use the unique key for the outer component
              className="group relative"
            >
              {/* Hover Glow Effect: Dynamically set gradient classes */}
              <div 
                className={`absolute -inset-0.5 bg-gradient-to-r from-${item.color.from}-600 to-${item.color.to}-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200`}
              ></div>
              
              {/* Card Content */}
              <div className="relative bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 group-hover:-translate-y-2 border border-gray-100 h-full">
                
                {/* Decorative Circle & Icon */}
                <div 
                  className={`absolute top-4 right-4 w-16 h-16 bg-gradient-to-br from-${item.color.from}-500 to-${item.color.to}-600 rounded-full opacity-10 group-hover:opacity-20 transition-opacity duration-300`}
                ></div>
                
                <div className="mb-6 relative">
                  <div 
                    className={`w-16 h-16 bg-gradient-to-br from-${item.color.from}-500 to-${item.color.to}-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    {item.icon} {/* Insert main icon */}
                  </div>
                  {/* Checkmark Icon */}
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                    {item.checkmarkIcon} {/* Insert checkmark/badge icon */}
                  </div>
                </div>
                
                <h3 className={`text-2xl font-bold text-gray-900 mb-4 group-hover:text-${item.color.from}-600 transition-colors duration-300`}>
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {item.description}
                </p>
                
                <div className={`flex items-center text-${item.color.from}-600 font-semibold group-hover:text-${item.color.from}-700 transition-colors duration-300`}>
                  <span className="text-sm">Learn More</span>
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}