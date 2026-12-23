import Link from "next/link";
import { serviceDetails } from "@/lib/service-details";
import { absoluteUrl, jsonLd } from "@/lib/seo";
export default function ServiceDetails({ slug }: { slug: keyof typeof serviceDetails }) {
  const service = serviceDetails[slug];
  const data = { "@context": "https://schema.org", "@graph": [
    { "@type": "Service", name: service.title, url: absoluteUrl(`/services/${slug}`), provider: { "@id": absoluteUrl("/#business") }, areaServed: { "@type": "City", name: "Vadodara" } },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") }, { "@type": "ListItem", position: 2, name: "Services", item: absoluteUrl("/services") }, { "@type": "ListItem", position: 3, name: service.title, item: absoluteUrl(`/services/${slug}`) }] },
  ] };
  return <section className="py-16 bg-gray-50 px-4"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(data) }} /><div className="max-w-6xl mx-auto"><h2 className="text-3xl font-bold mb-8">{service.title}</h2><div className="grid md:grid-cols-2 gap-8">{service.sections.map(section => <div key={section.heading}><h3 className="text-xl font-semibold mb-3">{section.heading}</h3><p className="text-gray-700 leading-relaxed">{section.text}</p></div>)}</div><div className="flex flex-wrap gap-5 mt-8"><Link href="/contact" className="bg-green-700 text-white rounded-lg px-6 py-3">Request a quotation</Link><Link href="/support/faq" className="py-3 text-emerald-800 underline">Read service FAQs</Link></div></div></section>;
}
