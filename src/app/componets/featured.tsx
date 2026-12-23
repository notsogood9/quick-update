import PlanCard from "./PlanCard";
import React from "react";

export default function FeaturedPlans() {
  const featuredPlans = [
    {
      id: 1,
      title: "Toner Cartridge Exchange",
      description: "Send us your printer model and cartridge number. We can match your empty cartridge with a remanufactured replacement.",
      image: "/plan-toner.webp",
      alt: "Black laser printer toner cartridge",
      features: ["Replacement of worn parts", "Fresh toner for each cartridge", "Page yield and warranty details by model"],
      price: "Pricing by cartridge model",
      action: "Explore cartridge exchange",
      link: "/services/remanufactured-cartridge"
    },
    {
      id: 2,
      title: "Printer and Copier Rentals",
      description: "Rent a printer or copier without paying the full purchase price upfront. Choose a monthly plan based on how much your office prints.",
      image: "/plan-printer.webp",
      alt: "Desktop printer with its paper tray extended",
      features: ["Printer selection based on monthly page count", "Maintenance options for your equipment", "Toner and consumable costs specified in your quote"],
      price: "Monthly rental plans",
      action: "Explore printer rentals",
      link: "/services/printer-it-equipment"
    },
    {
      id: 3,
      title: "Rent or Buy Desktops and Laptops",
      description: "Tell us how many people need computers and which applications they use. We can recommend systems for everyday office work or more demanding tasks.",
      image: "/plan-laptop.webp",
      alt: "Laptop connected to an external monitor at an office desk",
      features: ["Rental and purchase options", "Basic software installation and setup", "Service coverage tailored to your team"],
      price: "Quotes based on configuration and quantity",
      action: "Explore computer options",
      link: "/services/refurbished-products"
    }
  ];

  return (
    <section className="py-10 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-7">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Featured Plans
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Compare cartridge exchange, printer rentals and computer options for your office.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredPlans.map(plan => <PlanCard key={plan.id} plan={plan} />)}
        </div>

      </div>
    </section>
  );
}