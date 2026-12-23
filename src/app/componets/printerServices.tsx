"use client";
import ProductImage from "./ProductImage";

import React, { useState } from 'react';
import ProductEnquiryModal, { type ProductSelection } from '@/app/componets/ProductEnquiryModal';

const cartridgeSupplyCards = [
  {
    title: "HP Cartridges",
    subtitle: "Original & Compatible",
    items: [
      "HP 88A (CC388A) - LaserJet",
      "HP 12A (Q2612A) - LaserJet",
      "HP 85A (CE285A) - LaserJet",
      "HP 78A (CE278A) - LaserJet",
    ],
    productName: "HP Cartridges (Original & Compatible)",
    printerModel: "HP 88A (CC388A), HP 12A (Q2612A), HP 85A (CE285A), HP 78A (CE278A)",
  },
  {
    title: "Canon Cartridges",
    subtitle: "Original & Compatible",
    items: [
      "Canon 303 - LBP2900/3000",
      "Canon 325 - LBP6000/6200",
      "Canon 728 - MF4410/4430",
      "Canon 337 - MF211/212w",
    ],
    productName: "Canon Cartridges (Original & Compatible)",
    printerModel: "Canon 303 (LBP2900/3000), Canon 325 (LBP6000/6200), Canon 728 (MF4410/4430), Canon 337 (MF211/212w)",
  },
  {
    title: "Brother Cartridges",
    subtitle: "Original & Compatible",
    items: [
      "TN-2365 - HL-L2321D/2361DN",
      "TN-2280 - HL-2240D/2250DN",
      "TN-1000 - HL-1110/1210W",
      "TN-2130 - DCP-7055/7057",
    ],
    productName: "Brother Cartridges (Original & Compatible)",
    printerModel: "Brother TN-2365 (HL-L2321D/2361DN), TN-2280 (HL-2240D/2250DN), TN-1000 (HL-1110/1210W), TN-2130 (DCP-7055/7057)",
  },
];

const printerTypes = [
  {
    category: "Laser Printers",
    range: "Quality Range",
    types: ["HP LaserJet", "Canon ImageClass", "Brother HL Series", "Samsung Xpress"],
    price: "Starting ₹650/month",
    features: ["Fast Printing", "Sharp Text", "Low Cost per Page", "Compact Design"]
  },
  {
    category: "Laser Printers", 
    range: "Premium Range",
    types: ["HP Enterprise", "Canon Business", "Brother Business", "Xerox WorkCentre"],
    price: "Starting ₹1,200/month",
    features: ["High Speed", "Network Ready", "Large Paper Capacity", "Advanced Features"]
  },
  {
    category: "Multifunction Printers",
    range: "Quality Range", 
    types: ["HP DeskJet MFP", "Canon PIXMA MFP", "Epson EcoTank MFP", "Brother DCP Series"],
    price: "Starting ₹800/month",
    features: ["Print/Scan/Copy", "Color Printing", "WiFi Connected", "Mobile Printing"]
  },
  {
    category: "Multifunction Printers",
    range: "Premium Range",
    types: ["HP LaserJet Pro MFP", "Canon ImageClass MFP", "Brother MFC Series", "Samsung MultiXpress"],
    price: "Starting ₹1,500/month", 
    features: ["Professional Quality", "ADF Scanner", "Duplex Printing", "Ethernet & WiFi"]
  }
];

const printerCatalog = [
  {
    brand: 'HP',
    items: [
      {
        model: 'LaserJet 1020 Plus',
        sku: 'Q5929A',
        type: 'Laser Printer',
        image: '/printer/HP LaserJet 1020 Plus.webp',
        specs: ['14 ppm', '600x600 dpi', '150 Sheet Tray', 'USB 2.0'],
        rentalPrice: '₹650/month',
        purchasePrice: '₹8,500'
      },
      {
        model: 'LaserJet P1108',
        sku: 'CE651A', 
        type: 'Laser Printer',
        image: '/printer/HP LaserJet P1108.avif',
        specs: ['18 ppm', '600x600 dpi', '150 Sheet Tray', 'USB 2.0'],
        rentalPrice: '₹700/month',
        purchasePrice: '₹12,000'
      },
      {
        model: 'LaserJet Pro MFP M126nw',
        sku: 'CE749A',
        type: 'Multifunction Printer',
        image: '/printer/HP LaserJet Pro MFP M126nw.webp',
        specs: ['20 ppm', '600x600 dpi', '150 Sheet Tray', 'WiFi/USB'],
        rentalPrice: '₹1,200/month',
        purchasePrice: '₹18,500'
      },
      {
        model: 'LaserJet Pro M1536dnf MFP',
        sku: 'CE538A',
        type: 'Multifunction Printer',
        image: '/printer/HP LaserJet Pro M1536dnf MFP.jpg',
        specs: ['26 ppm', '600x600 dpi', '250 Sheet Tray', 'Network/USB'],
        rentalPrice: '₹1,500/month',
        purchasePrice: '₹22,000'
      },
      {
        model: 'LaserJet 1007',
        sku: 'CB414A',
        type: 'Laser Printer',
        image: '/printer/HP LaserJet 1007 Printer.jpg',
        specs: ['12 ppm', '600x600 dpi', '150 Sheet Tray', 'USB 2.0'],
        rentalPrice: '₹600/month',
        purchasePrice: '₹7,000'
      },
      {
        model: 'LaserJet M1005 MFP',
        sku: 'CB376A',
        type: 'Multifunction Printer',
        image: '/printer/HP LaserJet M1005 MFP.webp',
        specs: ['15 ppm', '600x600 dpi', '150 Sheet Tray', 'USB 2.0'],
        rentalPrice: '₹800/month',
        purchasePrice: '₹12,500'
      },
      {
        model: 'LaserJet Pro MFP M128nw',
        sku: 'CZ186A',
        type: 'Multifunction Printer',
        image: '/printer/HP LaserJet Pro MFP M128nw.webp',
        specs: ['22 ppm', '600x600 dpi', '150 Sheet Tray', 'WiFi/USB'],
        rentalPrice: '₹1,100/month',
        purchasePrice: '₹16,500'
      },
      {
        model: 'LaserJet Pro 400 MFP',
        sku: 'CF278A',
        type: 'Multifunction Printer',
        image: '/printer/HP Laserjet Pro 400 MFP.png',
        specs: ['35 ppm', '1200x1200 dpi', '250 Sheet Tray', 'Network/USB'],
        rentalPrice: '₹1,800/month',
        purchasePrice: '₹28,000'
      }
    ]
  },
  {
    brand: 'Canon',
    items: [
      {
        model: 'LBP2900',
        sku: 'LBP2900',
        type: 'Laser Printer', 
        image: '/printer/Canon LBP2900-LBP2900B.jpeg',
        specs: ['12 ppm', '600x600 dpi', '150 Sheet Tray', 'USB 2.0'],
        rentalPrice: '₹600/month',
        purchasePrice: '₹7,500'
      },
      {
        model: 'LBP6200d',
        sku: 'LBP6200d',
        type: 'Laser Printer',
        image: '/printer/Canon LBP6200d.jpg',
        specs: ['25 ppm', '600x600 dpi', '250 Sheet Tray', 'Duplex/USB'],
        rentalPrice: '₹900/month',
        purchasePrice: '₹15,000'
      },
      {
        model: 'ImageClass MF246dm',
        sku: 'MF246dm',
        type: 'Multifunction Printer',
        image: '/printer/ImageClass MF246dm.png',
        specs: ['24 ppm', '600x600 dpi', '250 Sheet Tray', 'WiFi/USB'],
        rentalPrice: '₹1,100/month',
        purchasePrice: '₹19,500'
      }
    ]
  },
  {
    brand: 'Brother',
    items: [
      {
        model: 'HL-L2321D',
        sku: 'HL-L2321D',
        type: 'Laser Printer',
        image: '/printer/Brother HL-L2321D.png',
        specs: ['30 ppm', '2400x600 dpi', '250 Sheet Tray', 'Duplex/USB'],
        rentalPrice: '₹750/month',
        purchasePrice: '₹13,500'
      },
      {
        model: 'DCP-L2520D',
        sku: 'DCP-L2520D',
        type: 'Multifunction Printer',
        image: '/printer/Brother DCP-L2520D.png',
        specs: ['30 ppm', '2400x600 dpi', '250 Sheet Tray', 'Duplex/USB'],
        rentalPrice: '₹950/month',
        purchasePrice: '₹16,000'
      },
      {
        model: 'DCP-L2541DW',
        sku: 'DCP-L2541DW',
        type: 'Multifunction Printer',
        image: '/printer/Brother DCP-L2541DW.jpg',
        specs: ['30 ppm', '2400x600 dpi', '250 Sheet Tray', 'WiFi/Duplex'],
        rentalPrice: '₹1,000/month',
        purchasePrice: '₹18,000'
      },
      {
        model: 'HL-L2440DW',
        sku: 'HL-L2440DW',
        type: 'Laser Printer',
        image: '/printer/Brother HL-L2440DW.webp',
        specs: ['30 ppm', '2400x600 dpi', '250 Sheet Tray', 'WiFi/Duplex'],
        rentalPrice: '₹800/month',
        purchasePrice: '₹14,500'
      },
      {
        model: 'DCP-L2640DW',
        sku: 'DCP-L2640DW',
        type: 'Multifunction Printer',
        image: '/printer/Brother DCP-L2640DW.webp',
        specs: ['30 ppm', '2400x600 dpi', '250 Sheet Tray', 'WiFi/Duplex'],
        rentalPrice: '₹1,100/month',
        purchasePrice: '₹20,000'
      }
    ]
  }
];

export default function PrinterServices() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductSelection | null>(null);

  const openProductModal = (selection: ProductSelection) => {
    setSelectedProduct(selection);
    setModalOpen(true);
  };

  return (
    <>
      <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-sm text-gray-600 mb-6">Catalogue prices and configurations are indicative. Confirm current price, taxes, stock, specifications and service terms in your quotation before ordering.</p>
        {/* <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Printer & AMC Services
          </h2>
          <p className="text-lg text-gray-600">
            Quality and Premium options for every business need
          </p>
        </div> */}




        {/* Printer Catalog */}
        <div className="mt-8">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-4">
            Printer Catalog - Rental & Purchase Options
          </h3>
          <p className="text-center text-gray-600 max-w-3xl mx-auto">
            Browse our complete range of printers available for monthly rental or outright purchase. Installation, maintenance and support depend on the selected equipment and quotation.
          </p>

          <div className="mt-6 space-y-7">
            {printerCatalog.map((category) => (
              <div key={category.brand}>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-6">
                  <h4 className="text-xl font-semibold text-gray-900">
                    {category.brand} Printer Range
                  </h4>
                  <span className="text-sm text-gray-500">
                    All printers are serviced and tested before deployment. Rental includes free maintenance.
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {category.items.map((item) => {
                    const productName = `${category.brand} ${item.model}`;
                    const prefilledModel = item.sku && item.sku !== item.model ? `${productName} (${item.sku})` : productName;

                    return (
                    <div key={`${category.brand}-${item.model}`} className="border border-gray-200 rounded-2xl p-4 shadow-sm bg-white flex flex-col">
                      <button
                        type="button"
                        onClick={() => openProductModal({ title: `${productName} Enquiry`, productName, printerModel: prefilledModel, service: 'Product Enquiry' })}
                        aria-label={`Enquire about ${productName}`}
                        className="w-full text-left cursor-pointer rounded-xl"
                      >
                        <ProductImage src={item.image} alt={`${category.brand} ${item.model} printer`} />
                      </button>

                      <div className="mt-3 space-y-2 flex-1 flex flex-col">
                        <div className="flex flex-wrap gap-2 items-center justify-between">
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
                            {item.model}
                          </span>
                          <span className="text-xs uppercase tracking-wider text-gray-500">
                            {item.sku}
                          </span>
                        </div>

                        <div>
                          <div className="text-xs font-semibold text-gray-500 uppercase mb-1">Product</div>
                          <h5 className="text-base font-semibold text-gray-900 leading-snug">
                            <button
                              type="button"
                              onClick={() => openProductModal({ title: `${productName} Enquiry`, productName, printerModel: prefilledModel, service: 'Product Enquiry' })}
                              className="text-left hover:text-emerald-700 transition-colors cursor-pointer"
                            >
                              {productName}
                            </button>
                          </h5>
                        </div>

                        <div>
                          <div className="text-xs font-semibold text-gray-500 uppercase mb-1">Category</div>
                          <p className="text-sm text-gray-700">{item.type}</p>
                        </div>

                        <div>
                          <div className="text-xs font-semibold text-gray-500 uppercase mb-2">Specifications</div>
                          <ul className="space-y-1 text-sm text-gray-600 list-disc list-inside">
                            {item.specs.map((spec) => (
                              <li key={spec}>{spec}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="pt-4 border-t border-gray-100 mt-auto">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <div className="text-xs font-semibold text-gray-500 uppercase mb-1">Rental</div>
                              <div className="text-lg font-bold text-green-600">{item.rentalPrice}</div>
                            </div>
                            <div>
                              <div className="text-xs font-semibold text-gray-500 uppercase mb-1">Purchase</div>
                              <div className="text-lg font-bold text-blue-600">{item.purchasePrice}</div>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => openProductModal({ title: `${productName} — Rental Enquiry`, productName, printerModel: prefilledModel, service: 'Printer Rental' })}
                            aria-label={`Rent ${productName}`}
                            className="bg-green-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors flex items-center justify-center"
                          >
                            Rent Now
                          </button>
                          <button
                            type="button"
                            onClick={() => openProductModal({ title: `${productName} — Purchase Enquiry`, productName, printerModel: prefilledModel, service: 'Product Enquiry' })}
                            aria-label={`Buy ${productName}`}
                            className="flex items-center justify-center bg-blue-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                          >
                            Buy Now
                          </button>
                        </div>
                      </div>
                    </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cartridge Section */}
        <div className="mt-8">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-4">
            Printer Cartridges & Supplies
          </h3>
          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-8">
            Original and compatible cartridges for all major printer brands. Fast delivery and competitive prices.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {cartridgeSupplyCards.map((supply) => (
              <div key={supply.title} className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm">
                <div className="text-center mb-4">
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    <button
                      type="button"
                      onClick={() => openProductModal({ title: `${supply.title} Enquiry`, productName: supply.productName, printerModel: supply.printerModel, service: 'Product Enquiry' })}
                      className="hover:text-emerald-700 transition-colors cursor-pointer"
                    >
                      {supply.title}
                    </button>
                  </h4>
                  <p className="text-sm text-gray-600">{supply.subtitle}</p>
                </div>
                <ul className="space-y-2 text-sm text-gray-700 mb-4">
                  {supply.items.map((line) => (
                    <li key={line}>• {line}</li>
                  ))}
                </ul>
                <div className="text-center">
                  <button
                    type="button"
                    onClick={() => openProductModal({ title: `${supply.title} Enquiry`, productName: supply.productName, printerModel: supply.printerModel, service: 'Product Enquiry' })}
                    aria-label={`Buy ${supply.title}`}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors w-full inline-block text-center"
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center bg-blue-50 p-6 rounded-xl">
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Need a Specific Cartridge?</h4>
            <p className="text-gray-600 mb-4">Can&apos;t find your cartridge model? Contact us for availability and pricing.</p>
            <button
              type="button"
              onClick={() => openProductModal({ title: 'Cartridge Quote Request', productName: 'Printer Cartridge (Custom Model)', printerModel: '', service: 'Product Enquiry' })}
              className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              Get Cartridge Quote
            </button>
          </div>
        </div>

        {/* Additional Services */}
        <div className="mt-12 bg-gray-50 p-6 rounded-xl">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Printer Services We Offer:</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <div className="font-semibold text-gray-900">Free Installation</div>
                <div className="text-sm text-gray-600">Professional setup at your location</div>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <div className="font-semibold text-gray-900">Free Maintenance</div>
                <div className="text-sm text-gray-600">Regular servicing and repairs</div>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              </div>
              <div>
                <div className="font-semibold text-gray-900">Service Support</div>
                <div className="text-sm text-gray-600">Round-the-clock technical assistance</div>
              </div>
            </div>
          </div>
        </div>

        {/* Purchase Option */}
        <div className="mt-12 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-4">Want to Buy Instead?</h3>
              <p className="text-blue-100 mb-4">
                We also sell printers at competitive prices with warranty and after-sales support
              </p>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Best Market Prices
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Confirm warranty coverage
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Discuss setup and training
                </li>
              </ul>
            </div>
            <div className="text-center">
              <button
                type="button"
                onClick={() => openProductModal({ title: 'Printer Purchase Quote', productName: 'Printer Purchase', printerModel: '', service: 'Product Enquiry' })}
                suppressHydrationWarning
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Get Purchase Quote
              </button>
            </div>
          </div>
        </div>

        {/* Printer Types - Moved to End */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {printerTypes.map((item, index) => (
            <div 
              key={index}
              className={`border-2 rounded-xl p-6 ${
                item.range === "Premium Range" 
                  ? "border-green-500 bg-green-50" 
                  : "border-gray-200 bg-white"
              }`}
            >
              {/* Header */}
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{item.category}</h3>
                  <span className={`inline-block mt-2 px-3 py-1 rounded-full text-sm font-medium ${
                    item.range === "Premium Range"
                      ? "bg-green-600 text-white"
                      : "bg-gray-200 text-gray-700"
                  }`}>
                    {item.range}
                  </span>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-green-600">{item.price}</div>
                </div>
              </div>

              {/* Types */}
              <div className="mb-4">
                <div className="text-sm font-medium text-gray-700 mb-2">Available Types:</div>
                <div className="flex flex-wrap gap-2">
                  {item.types.map((type, idx) => (
                    <span key={idx} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                      {type}
                    </span>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div>
                <div className="text-sm font-medium text-gray-700 mb-2">Features:</div>
                <ul className="space-y-1">
                  {item.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-600">
                      <svg className="w-4 h-4 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <button
                type="button"
                onClick={() => openProductModal({ title: `${item.category} Quote`, productName: `${item.category} (${item.range})`, printerModel: item.types.join(', '), service: 'Product Enquiry' })}
                suppressHydrationWarning
                className="mt-6 w-full bg-green-600 text-white py-2 rounded-lg font-medium hover:bg-green-700 transition-colors"
              >
                Get Quote
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>

      {/* modal for buy/rent actions */}
      <ProductEnquiryModal open={modalOpen} onClose={() => setModalOpen(false)} product={selectedProduct} />
    </>
  );
}
