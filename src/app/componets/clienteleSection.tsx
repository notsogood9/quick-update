"use client";

import React from 'react';
import Image from 'next/image';

const majorClients = [
  { 
    name: "Indian Oil Corporation", 
    category: "Oil & Gas",
    logo: "/clients/iocl.gif",
    bgColor: "bg-red-50"
  },
  { 
    name: "Employees Provident Fund Organisation", 
    category: "Government",
    logo: "/clients/epfo.png",
    bgColor: "bg-indigo-50"
  },
  { 
    name: "Torrent Power", 
    category: "Energy & Utilities",
    logo: "/clients/torrent.png",
    bgColor: "bg-blue-50"
  },
  { 
    name: "DMart", 
    category: "Retail",
    logo: "/clients/dmart.jpg",
    bgColor: "bg-yellow-50"
  },
  { 
    name: "AMI", 
    category: "Manufacturing",
    logo: "/clients/ami.png",
    bgColor: "bg-green-50"
  },
  { 
    name: "SISE Corporation", 
    category: "Technology",
    logo: "/clients/SISE.IS_BIG.png",
    bgColor: "bg-purple-50"
  },
  { 
    name: "Leading Enterprise", 
    category: "Corporate",
    logo: "/clients/OIP.webp",
    bgColor: "bg-cyan-50"
  },
  { 
    name: "ONGC", 
    category: "Oil & Gas",
    logo: "/clients/iocl.gif",
    bgColor: "bg-orange-50"
  }
];

export default function ClienteleSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-blue-600 bg-blue-50 px-4 py-2 rounded-full mb-4 inline-block">
            Our Clientele
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            Trusted by Industry Leaders
          </h2>
          <div className="flex gap-2 mb-6 justify-center">
            <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"></div>
            <div className="w-12 h-1 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full"></div>
            <div className="w-12 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
          </div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Serving major corporations and government organizations across India with reliable, sustainable technology solutions
          </p>
        </div>

        {/* Client Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {majorClients.map((client, index) => (
            <div 
              key={index}
              className="group bg-white p-6 rounded-2xl border-2 border-gray-100 hover:border-blue-200 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <div className={`relative w-24 h-24 ${client.bgColor} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-sm overflow-hidden`}>
                  <Image
                    src={client.logo}
                    alt={`${client.name} logo`}
                    width={80}
                    height={80}
                    className="object-contain p-2"
                    onError={(e) => {
                      // Fallback to company initials if image fails to load
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const parent = target.parentElement;
                      if (parent) {
                        parent.innerHTML = `<div class="text-2xl font-bold text-gray-400">${client.name.split(' ').map(w => w[0]).join('').slice(0, 2)}</div>`;
                      }
                    }}
                  />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2 text-base leading-tight group-hover:text-blue-600 transition-colors">{client.name}</h3>
                  <span className="inline-block px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">{client.category}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="text-center p-8 bg-white rounded-2xl shadow-md border border-gray-100">
            <div className="text-4xl font-bold text-blue-600 mb-2">4000+</div>
            <div className="text-gray-600 font-medium">Happy Clients</div>
          </div>
          <div className="text-center p-8 bg-white rounded-2xl shadow-md border border-gray-100">
            <div className="text-4xl font-bold text-green-600 mb-2">8</div>
            <div className="text-gray-600 font-medium">States Covered</div>
          </div>
          <div className="text-center p-8 bg-white rounded-2xl shadow-md border border-gray-100">
            <div className="text-4xl font-bold text-purple-600 mb-2">100+</div>
            <div className="text-gray-600 font-medium">Government Organizations</div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6">
            Join these industry leaders in choosing sustainable, cost-effective technology solutions
          </p>
          <a
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-cyan-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Become Our Client
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
