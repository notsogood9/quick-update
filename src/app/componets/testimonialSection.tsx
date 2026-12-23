import Link from "next/link";
export default function TestimonialSection() {
  return <section className="py-16 bg-green-50 px-4"><div className="max-w-4xl mx-auto text-center"><h2 className="text-3xl font-bold mb-4">Discuss a solution for your office</h2><p className="text-gray-700 mb-6">Tell us your printer models, monthly usage and location. We can discuss cartridge supply, rental or maintenance requirements and prepare a quotation.</p><Link href="/contact" className="inline-block rounded-lg bg-green-700 px-6 py-3 text-white">Discuss your requirements</Link></div></section>;
}
