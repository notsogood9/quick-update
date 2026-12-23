"use client";

import ProductImage from './ProductImage';
import React, { useState } from 'react';
import { business } from '@/lib/business';
import ProductEnquiryModal, { type ProductSelection } from './ProductEnquiryModal';

const createProductName = (brand: string, models: string[]) => {
  const topTwo = models.slice(0, 2).map((model) => `${brand} ${model}`);
  return `ASHMITI REMANUFACATURED COMPITABLE CARTRIDGE FOR ${topTwo.join(' & ')}`;
};

const cartridgeTypes = [
  {
    category: "Laser Toner Cartridges",
    range: "Quality Range",
    types: ["HP LaserJet", "Canon ImageClass", "Brother HL Series", "Samsung Xpress"],
    price: "Starting ₹800",
    features: ["Compatible", "Good Print Quality", "Standard Yield"]
  },
  {
    category: "Laser Toner Cartridges",
    range: "Premium Range",
    types: ["HP Original", "Canon Genuine", "Brother Original", "Xerox OEM"],
    price: "Starting ₹2,500",
    features: ["Original OEM", "Best Print Quality", "High Yield", "Confirm Warranty Terms"]
  },
  {
    category: "Inkjet Cartridges",
    range: "Quality Range",
    types: ["HP 680/803", "Canon 810/811", "Epson 003/664", "Brother LC Series"],
    price: "Starting ₹300",
    features: ["Compatible", "Good Color Output", "Standard Pages"]
  },
  {
    category: "Inkjet Cartridges",
    range: "Premium Range",
    types: ["HP Original", "Canon Genuine", "Epson Original", "Brother Genuine"],
    price: "Starting ₹600",
    features: ["Original OEM", "Vibrant Colors", "More Pages", "Smudge-Free"]
  }
];

type Cartridge = {code: string; sku: string; type: string; image?: string; models: string[]; availability?: 'in-stock' | 'out-of-stock' | 'unknown'};
const cartridgeCatalog: {brand: string; items: Cartridge[]}[] = [
  {
    brand: 'HP',
    items: [
      {
        code: '12A',
        sku: 'Q2612A',
        type: 'Remanufactured Cartridge',
        image: '/cartdige/HP 12A.jpg',
        models: ['LaserJet 1010', 'LaserJet 1012', 'LaserJet 1015', 'LaserJet 1020', 'LaserJet 1022', 'LaserJet 3050', 'LaserJet 3052', 'LaserJet 3055', 'M1005 MFP']
      },
      {
        code: '88A',
        sku: 'CE288A',
        type: 'Remanufactured Cartridge',
        image: '/cartdige/88A.webp',
        models: ['LaserJet Pro P1007', 'LaserJet Pro P1008', 'LaserJet Pro M1213', 'LaserJet Pro M1216', 'LaserJet Pro M1218', 'LaserJet Pro M1136 MFP']
      },
      {
        code: '337A',
        sku: 'CF337A',
        type: 'Remanufactured Cartridge',
        image: '/cartdige/337A.webp',
        models: ['LaserJet Enterprise M506', 'LaserJet Enterprise M527']
      },
      {
        code: '328A',
        sku: 'CE328A',
        type: 'Remanufactured Cartridge',
        image: undefined,
        models: ['LaserJet Pro P1606dn', 'LaserJet Pro M1536dnf']
      },
      {
        code: '28A',
        sku: 'CF228A',
        type: 'Remanufactured Cartridge',
        image: undefined,
        models: ['LaserJet Pro M402', 'LaserJet Pro M426']
      },
      {
        code: '137A',
        sku: 'W1370A',
        type: 'Remanufactured Cartridge',
        image: undefined,
        models: ['LaserJet M110', 'LaserJet M111', 'LaserJet M140']
      },
      {
        code: '77A',
        sku: 'CF277A',
        type: 'Remanufactured Cartridge',
        image: '/cartdige/77A.jpg',
        models: ['LaserJet Pro M404', 'LaserJet Pro M428']
      },
      {
        code: '152A',
        sku: 'W1520A',
        type: 'Remanufactured Cartridge',
        image: undefined,
        models: ['LaserJet Pro 4003', 'LaserJet Pro MFP 4103']
      },
      {
        code: '05A',
        sku: 'CE505A',
        type: 'Remanufactured Cartridge',
        image: '/cartdige/05A-1.webp',
        models: ['LaserJet P2035', 'LaserJet P2055']
      },
      {
        code: '05A-2',
        sku: 'CE505A',
        type: 'Remanufactured Cartridge',
        image: '/cartdige/05A-2.webp',
        models: ['LaserJet P2035', 'LaserJet P2055']
      },
      {
        code: '80A',
        sku: 'CF280A',
        type: 'Remanufactured Cartridge',
        image: '/cartdige/80A.webp',
        models: ['LaserJet Pro 400 M401', 'LaserJet Pro 400 M425']
      },
      {
        code: '49A',
        sku: 'Q5949A',
        type: 'Remanufactured Cartridge',
        image: '/cartdige/49A.webp',
        models: ['LaserJet 1160', 'LaserJet 1320', 'LaserJet 3390', 'LaserJet 3392']
      },
      {
        code: '53A',
        sku: 'Q7553A',
        type: 'Remanufactured Cartridge',
        image: '/cartdige/53A.webp',
        models: ['LaserJet P2014', 'LaserJet P2015', 'LaserJet M2727 MFP']
      },
      {
        code: '78A',
        sku: 'CE278A',
        type: 'Remanufactured Cartridge',
        image: '/cartdige/78A.webp',
        models: ['LaserJet Pro P1566', 'LaserJet Pro P1606dn', 'LaserJet Pro M1536dnf']
      },
      {
        code: '166A',
        sku: 'W1660A',
        type: 'Remanufactured Cartridge',
        image: undefined,
        models: ['LaserJet 1000 series', 'LaserJet 1200 series']
      },
      {
        code: '83A',
        sku: 'CF283A',
        type: 'Remanufactured Cartridge',
        image: '/cartdige/83A.webp',
        models: ['LaserJet Pro M125', 'LaserJet Pro M127', 'LaserJet Pro M128']
      },
      {
        code: '87A',
        sku: 'CF287A',
        type: 'Remanufactured Cartridge',
        image: '/cartdige/87A-1.webp',
        models: ['LaserJet Enterprise M506', 'LaserJet Enterprise M527']
      },
      {
        code: '87A-2',
        sku: 'CF287A',
        type: 'Remanufactured Cartridge',
        image: '/cartdige/87A-2.webp',
        models: ['LaserJet Enterprise M506', 'LaserJet Enterprise M527']
      },
      {
        code: '401A',
        sku: 'CF400A',
        type: 'Remanufactured Cartridge',
        image: '/cartdige/401A.webp',
        models: ['Color LaserJet Pro M252', 'Color LaserJet Pro M277']
      },
      {
        code: '402A',
        sku: 'CF401A',
        type: 'Remanufactured Cartridge',
        image: '/cartdige/401A.webp',
        models: ['Color LaserJet Pro M252', 'Color LaserJet Pro M277']
      },
      {
        code: '403A',
        sku: 'CF403A',
        type: 'Remanufactured Cartridge',
        image: '/cartdige/401A.webp',
        models: ['Color LaserJet Pro M252', 'Color LaserJet Pro M277']
      },
      {
        code: '404A',
        sku: 'CF404A',
        type: 'Remanufactured Cartridge',
        image: '/cartdige/401A.webp',
        models: ['Color LaserJet Pro M252', 'Color LaserJet Pro M277']
      },
      {
        code: '501A',
        sku: 'Q6470A',
        type: 'Remanufactured Cartridge',
        image: undefined,
        models: ['Color LaserJet 3600', 'Color LaserJet 3800', 'Color LaserJet CP3505']
      },
      {
        code: '502A',
        sku: 'Q6471A',
        type: 'Remanufactured Cartridge',
        image: undefined,
        models: ['Color LaserJet 3600', 'Color LaserJet 3800', 'Color LaserJet CP3505']
      },
      {
        code: '503A',
        sku: 'Q6473A',
        type: 'Remanufactured Cartridge',
        image: undefined,
        models: ['Color LaserJet 3600', 'Color LaserJet 3800', 'Color LaserJet CP3505']
      },
      {
        code: '504A',
        sku: 'Q6472A',
        type: 'Remanufactured Cartridge',
        image: undefined,
        models: ['Color LaserJet 3600', 'Color LaserJet 3800', 'Color LaserJet CP3505']
      },
      {
        code: '30A',
        sku: 'CF230A',
        type: 'Remanufactured Cartridge',
        image: '/cartdige/30A.webp',
        models: ['LaserJet Pro M203', 'LaserJet Pro M227']
      },
      {
        code: '31A',
        sku: 'CF231A',
        type: 'Drum Unit',
        image: '/cartdige/31A.avif',
        models: ['LaserJet Pro M203', 'LaserJet Pro M227']
      }
    ]
  },
  {
    brand: 'Canon',
    items: [
      {
        code: '925',
        sku: 'Cartridge 925',
        type: 'Remanufactured Cartridge',
        image: '/cartdige/925-1.webp',
        models: ['LBP 6000', 'LBP 6020', 'LBP 6030']
      },
      {
        code: '925-2',
        sku: 'Cartridge 925',
        type: 'Remanufactured Cartridge',
        image: '/cartdige/925-2.webp',
        models: ['LBP 6000', 'LBP 6020', 'LBP 6030']
      },
      {
        code: '072',
        sku: '072',
        type: 'Remanufactured Cartridge',
        image: undefined,
        models: ['imageCLASS MF272dw', 'imageCLASS MF274dw']
      },
      {
        code: '071',
        sku: '071',
        type: 'Remanufactured Cartridge',
        image: '/cartdige/71.jpg',
        models: ['imageCLASS MF270', 'imageCLASS MF271', 'imageCLASS MF272 series']
      }
    ]
  },
  {
    brand: 'Brother',
    items: [
      {
        code: '2365',
        sku: 'TN-2365',
        type: 'Remanufactured Cartridge',
        image: '/cartdige/2365.webp',
        models: ['DCP-L2520D', 'DCP-L2541DW', 'HL-L2321D']
      },
      {
        code: '420',
        sku: 'TN-420',
        type: 'Remanufactured Cartridge',
        image: undefined,
        models: ['HL-2130', 'DCP-7055', 'MFC-7360']
      },
      {
        code: '021',
        sku: 'TN-2021',
        type: 'Remanufactured Cartridge',
        image: undefined,
        models: ['HL-2130', 'HL-2240', 'DCP-7055']
      },
      {
        code: '2570',
        sku: 'TN-2570',
        type: 'Remanufactured Cartridge',
        image: undefined,
        models: ['DCP-L2640DW', 'HL-L2440DW']
      }
    ]
  },
  {
    brand: 'Samsung',
    items: [
      {
        code: '101',
        sku: 'MLT-D101S',
        type: 'Remanufactured Cartridge',
        image: '/cartdige/101.webp',
        models: ['ML-2161', 'SCX-3401', 'M2070']
      },
      {
        code: '111',
        sku: 'MLT-D111S',
        type: 'Remanufactured Cartridge',
        image: '/cartdige/205S.webp',
        models: ['Xpress M2020', 'Xpress M2070 series']
      },
      {
        code: '205',
        sku: 'MLT-D205S',
        type: 'Remanufactured Cartridge',
        image: '/cartdige/205.webp',
        models: ['ML-3310', 'ML-3710', 'SCX-4833', 'SCX-5637']
      },
      {
        code: '203',
        sku: 'MLT-D203S',
        type: 'Remanufactured Cartridge',
        image: '/cartdige/205S.webp',
        models: ['ProXpress M3320', 'ProXpress M3370', 'ProXpress M3820', 'ProXpress M3870']
      }
    ]
  }
];

export default function CartridgeServices() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductSelection | null>(null);

  const openProductModal = (selection: ProductSelection) => {
    setSelectedProduct(selection);
    setModalOpen(true);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cartridge Catalog */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-4">
            Ashmiti Remanufactured Compatible Cartridges
          </h3>
          <p className="text-center text-gray-600 max-w-3xl mx-auto">
            Browse our most popular ASHMITI remanufactured compatible cartridges with ready-to-ship inventory for HP, Canon, Brother, and Samsung printers.
          </p>

          <div className="mt-6 space-y-7">
            {cartridgeCatalog.map((category) => (
              <div key={category.brand}>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-6">
                  <h4 className="text-xl font-semibold text-gray-900">
                    {category.brand} Range
                  </h4>
                  <span className="text-sm text-gray-500">
                    Confirm the cartridge code, compatible printer models and expected yield before ordering.
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {category.items.map((item) => {
                    const productName = createProductName(category.brand, item.models);
                    const compatibleModels = item.models.map(model => `${category.brand} ${model}`).join(', ');
                    const prefilledModel = `${compatibleModels} (${category.brand} ${item.code} / ${item.sku})`.slice(0, 250);
                    const selection: ProductSelection = {
                      title: `${category.brand} ${item.code} Enquiry`,
                      productName,
                      printerModel: prefilledModel,
                      service: 'Product Enquiry',
                    };

                    return (
                      <div key={`${category.brand}-${item.code}`} className="border border-gray-200 rounded-2xl p-4 shadow-sm bg-white flex flex-col h-full">
                        <button
                          type="button"
                          onClick={() => openProductModal(selection)}
                          aria-label={`Enquire about ${productName}`}
                          className="w-full text-left cursor-pointer rounded-xl"
                        >
                          <ProductImage src={item.image} availability={item.availability} alt={`${category.brand} ${item.code} remanufactured cartridge`} />
                        </button>

                        <div className="mt-3 space-y-2 flex-1 flex flex-col">
                          <div className="flex flex-wrap gap-2 items-center justify-between">
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                              {item.code}
                            </span>
                            <span className="text-xs uppercase tracking-wider text-gray-500">
                              {item.sku}
                            </span>
                          </div>

                          <div>
                            <div className="text-xs font-semibold text-gray-500 uppercase mb-1">Product Name</div>
                            <h5 className="text-base font-semibold text-gray-900 leading-snug">
                              <button
                                type="button"
                                onClick={() => openProductModal(selection)}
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
                            <div className="text-xs font-semibold text-gray-500 uppercase mb-2">Compatible Printers</div>
                            <p className="text-sm text-gray-600 leading-relaxed">{compatibleModels}</p>
                          </div>

                          <div className="flex-1"></div>

                          <div className="pt-4 border-t border-gray-100 mt-auto">
                            <div className="flex gap-2">
                                <button type="button" onClick={() => openProductModal(selection)} className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                                  Buy Now
                                </button>
                                <a href={business.phoneHref} className="flex-1 bg-green-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors text-center flex items-center justify-center">
                                  Call Now
                                </a>
                              </div>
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

        {/* Additional Services */}
        <div className="mt-12 bg-gray-50 p-6 rounded-xl">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Cartridge Services We Offer:</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <div>
                <div className="font-semibold text-gray-900">Cartridge Refilling</div>
                <div className="text-sm text-gray-600">Eco-friendly refill services</div>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
              </div>
              <div>
                <div className="font-semibold text-gray-900">Exchange Program</div>
                <div className="text-sm text-gray-600">Trade old for new cartridges</div>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <div>
                <div className="font-semibold text-gray-900">Bulk Orders</div>
                <div className="text-sm text-gray-600">Special pricing for bulk</div>
              </div>
            </div>
          </div>
        </div>

        {/* Cartridge Types - Moved to End */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {cartridgeTypes.map((item, index) => (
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
                suppressHydrationWarning
                className="mt-6 w-full bg-green-600 text-white py-2 rounded-lg font-medium hover:bg-green-700 transition-colors"
                onClick={() => openProductModal({
                  title: `${item.category} Quote`,
                  productName: `${item.category} (${item.range})`,
                  printerModel: item.types.join(', '),
                  service: 'Product Enquiry',
                })}
              >
                Get Quote
              </button>
            </div>
          ))}
        </div>
        <ProductEnquiryModal open={modalOpen} onClose={() => setModalOpen(false)} product={selectedProduct} />
      </div>
    </section>
  );
}
