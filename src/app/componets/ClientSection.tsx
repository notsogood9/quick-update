"use client";

import Image from "next/image";

const clientImages = [
  { src: "/clients/ami.png", alt: "AMI", name: "AMI" },
  { src: "/clients/dmart.jpg", alt: "D-Mart", name: "D-Mart" },
  { src: "/clients/epfo.png", alt: "EPFO", name: "EPFO" },
  { src: "/clients/iocl.gif", alt: "IOCL", name: "IOCL" },
  { src: "/clients/OIP.webp", alt: "Client", name: "Client" },
  { src: "/clients/SISE.IS_BIG.png", alt: "SISE", name: "SISE" },
  { src: "/clients/torrent.png", alt: "Torrent", name: "Torrent" },
];

export default function ClientSection() {

  return (
    <>
      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 20s linear infinite;
        }
      `}</style>
      <div className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-sm font-medium text-green-600 bg-green-50 px-4 py-2 rounded-full mb-4 inline-block">
            Our Clients
          </span>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Trusted by Leading Organizations
          </h2>
          <div className="flex gap-2 mb-4 justify-center">
            <div className="w-8 h-1 bg-cyan-400"></div>
            <div className="w-8 h-1 bg-red-500"></div>
            <div className="w-8 h-1 bg-yellow-400"></div>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            From government organizations to private enterprises, we serve diverse clients across India
          </p>
        </div>

        {/* Animated Moving Line */}
        <div className="relative overflow-hidden">
          <div className="flex animate-scroll">
            {/* First set of logos */}
            {clientImages.map((client, index) => (
              <div
                key={`first-${index}`}
                className="flex-shrink-0 mx-4 sm:mx-8 group flex items-center justify-center p-2 sm:p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 min-w-[100px]"
              >
                <Image
                  src={client.src}
                  alt={client.alt}
                  width={140}
                  height={80}
                  className="max-h-12 sm:max-h-16 w-auto object-contain transition-all duration-300"
                  style={{ width: "auto", height: "auto" }}
                />
              </div>
            ))}
            {/* Duplicate set for seamless loop */}
            {clientImages.map((client, index) => (
              <div
                key={`second-${index}`}
                className="flex-shrink-0 mx-4 sm:mx-8 group flex items-center justify-center p-2 sm:p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 min-w-[100px]"
              >
                <Image
                  src={client.src}
                  alt={client.alt}
                  width={140}
                  height={80}
                  className="max-h-12 sm:max-h-16 w-auto object-contain transition-all duration-300"
                  style={{ width: "auto", height: "auto" }}
                />
              </div>
            ))}
          </div>
        </div>

        
      </div>
    </div>
    </>
  );
}
