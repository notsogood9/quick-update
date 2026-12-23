import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "./componets/Navbar";
import Footer from "./componets/Footer";
import { business, mapUrl } from "@/lib/business";
import { absoluteUrl, jsonLd, siteUrl } from "@/lib/seo";
const poppins = localFont({
  src: [
    { path: "../../public/Poppins/Poppins-Regular.ttf", weight: "400", style: "normal" },
    { path: "../../public/Poppins/Poppins-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "../../public/Poppins/Poppins-Bold.ttf", weight: "700", style: "normal" },
  ], variable: "--font-poppins", display: "swap", preload: true,
});
export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: "Printer Rental & Cartridge Refilling in Vadodara | Ashmiti Enterprise", template: "%s | Ashmiti Enterprise" },
  description: "Printer rental, toner cartridge refilling, AMC and IT equipment from Ashmiti Enterprise in Vadodara. Discuss your office printing requirements with our team.",
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  robots: process.env.SITE_NOINDEX === "true" ? { index: false, follow: false } : { index: true, follow: true },
};
const organization = {
  "@context": "https://schema.org", "@type": "LocalBusiness", "@id": absoluteUrl("/#business"),
  name: business.name, url: siteUrl.origin, logo: absoluteUrl("/hero.png"), image: absoluteUrl("/hero.png"),
  hasMap: mapUrl,
  telephone: business.phone, email: business.email, foundingDate: business.foundingYear,
  address: { "@type": "PostalAddress", streetAddress: business.streetAddress, addressLocality: business.locality, addressRegion: business.region, postalCode: business.postalCode, addressCountry: "IN" },
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "10:00", closes: "18:00" }, { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "00:00", closes: "00:00" }],
  areaServed: { "@type": "City", name: business.locality },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-IN"><body className={`${poppins.variable} antialiased`}>
    <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[200] focus:bg-white focus:p-3 focus:text-green-800">Skip to content</a>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(organization) }} />
    <Navbar /><main id="main-content" tabIndex={-1}>{children}</main><Footer />
  </body></html>;
}
