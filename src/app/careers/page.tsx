import { pageMetadata } from "@/lib/seo";
import ApplicationForm from "./ApplicationForm";

export const metadata = pageMetadata(
  "Careers in Vadodara",
  "Explore Tally accountant, printer field technician and computer repair technician jobs in Vadodara. Apply for an opening or send a general application.",
  "/careers"
);

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-gray-50 px-4 pb-10 pt-24 sm:pt-28">
      <div className="mx-auto max-w-6xl">
        <header className="mb-5">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-emerald-800">Careers · Vadodara</p>
          <h1 className="mb-4">Work with Ashmiti Enterprise</h1>
          <p className="leading-relaxed text-gray-700">
            Choose one of our three openings or <a href="#application" className="font-medium text-emerald-800 underline">send a general application</a>.
          </p>
        </header>
        <ApplicationForm />
      </div>
    </div>
  );
}
