"use client";

import { useRef, useState, type FormEvent } from "react";
import { business } from "@/lib/business";
import { submitEnquiry } from "@/lib/submit-enquiry";

const endpoint = process.env.NEXT_PUBLIC_CAREERS_FORMSPREE_ENDPOINT?.trim() || business.formEndpoint;
const field = "mt-1.5 block w-full rounded-lg border border-gray-300 bg-white px-3 py-3 font-normal";

const openings = [
  {
    title: "Tally Accountant",
    duties: "Record purchases, sales, receipts and payments in Tally. Reconcile bank statements, track outstanding invoices and prepare GST records for review.",
    skills: "Familiarity with TallyPrime, bookkeeping, GST invoicing and spreadsheets.",
  },
  {
    title: "Field Technician – Printer Repair",
    duties: "Visit customers to diagnose paper jams, print quality issues and connectivity faults. Service printers, replace worn parts and run test prints before closing each job.",
    skills: "Hands-on printer troubleshooting, clear service notes and the ability to explain repairs to customers on site.",
  },
  {
    title: "Computer Repair Technician",
    duties: "Diagnose desktop and laptop faults, replace components and install operating systems and drivers. Test repaired devices and document the work before handover.",
    skills: "Experience with hardware diagnostics, Windows troubleshooting, basic networking and careful handling of customer data.",
  },
];

function isResumeLink(value: string) {
  if (!URL.canParse(value)) return false;
  const url = new URL(value);
  if (url.username || url.password) return false;
  if (url.origin === "https://docs.google.com") {
    return /^\/document\/(?:u\/\d+\/)?d\/[\w-]+(?:\/|$)/.test(url.pathname);
  }
  if (url.origin !== "https://drive.google.com") return false;
  return /^\/file\/(?:u\/\d+\/)?d\/[\w-]+(?:\/|$)/.test(url.pathname) ||
    (url.pathname === "/open" && /^[\w-]+$/.test(url.searchParams.get("id") ?? ""));
}

export default function ApplicationForm() {
  const pending = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const [role, setRole] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [error, setError] = useState("");

  function chooseRole(title: string) {
    if (status === "sent") {
      pending.current = false;
      setStatus("idle");
    }
    setRole(title);
    formRef.current?.scrollIntoView({ block: "start" });
    formRef.current?.querySelector<HTMLInputElement>('input[name="name"]')?.focus({ preventScroll: true });
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const resume = String(data.get("resumeLink") ?? "").trim();
    if (!isResumeLink(resume)) {
      setError("Paste a Google Drive file or Google Docs document link. Folder links aren’t accepted.");
      form.querySelector<HTMLInputElement>("#resume")?.focus();
      return;
    }
    data.set("resumeLink", resume);
    if (data.get("_gotcha")) return;
    pending.current = true;
    setStatus("sending");
    try {
      await submitEnquiry(endpoint, data);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
      pending.current = false;
    }
  }

  return (
    <div className="grid items-start gap-7 lg:grid-cols-[5fr_6fr] lg:gap-10">
      <section aria-labelledby="openings">
        <h2 id="openings" className="mb-4">Current openings</h2>
        <div className="space-y-4">
          {openings.map(job => (
            <article key={job.title} className="rounded-2xl border border-gray-200 bg-white p-5">
              <p className="text-sm font-medium text-emerald-800">1 vacancy</p>
              <h3 className="my-2">{job.title}</h3>
              <p className="text-sm leading-relaxed text-gray-700">{job.duties}</p>
              <p className="mt-2 text-sm leading-relaxed text-gray-700"><strong>Useful skills</strong> · {job.skills}</p>
              <button type="button" disabled={status === "sending"} onClick={() => chooseRole(job.title)}
                className="mt-3 min-h-11 rounded-lg bg-emerald-50 px-4 text-sm font-semibold text-emerald-800 hover:bg-emerald-100">
                Apply for this role<span className="sr-only"> – {job.title}</span>
              </button>
            </article>
          ))}
        </div>
      </section>
      <form ref={formRef} id="application" action={endpoint} method="post" onSubmit={submit}
        className="min-w-0 scroll-mt-24 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8">
        <h2 className="mb-2">NEW IDEAS: COME TO ASHMITI</h2>
        <p className="mb-3 text-sm leading-relaxed text-gray-700">
          Apply for a listed role or tell us how you’d like to contribute. We welcome general applications even when your role isn’t listed.
        </p>
        <div role="status">
          {status === "sent" && <p className="mt-4 rounded-lg bg-emerald-50 p-4 text-emerald-900">Thank you. Your application has been received. <button type="button" className="underline" onClick={() => chooseRole("")}>Start another application</button></p>}
        </div>
        {status !== "sent" && <>
          <p className="mb-6 text-sm text-gray-600">All fields are required unless marked optional.</p>
          <input type="hidden" name="_subject" value={`Careers – ${openings.find(job => job.title === role)?.title ?? "General application"}`} />
          <input type="hidden" name="source" value="Careers" />
          <input type="text" name="_gotcha" hidden tabIndex={-1} autoComplete="off" />
          <fieldset disabled={status === "sending"} className="grid gap-5 text-sm font-medium sm:grid-cols-2">
            <label>Full name
              <input className={field} name="name" autoComplete="name" required pattern=".*\S.*" maxLength={120} />
            </label>
            <label>Phone number
              <input className={field} type="tel" name="phone" autoComplete="tel" required pattern="[+]?[0-9][0-9 ]{6,18}" placeholder="+91 98765 43210" />
            </label>
            <label className="sm:col-span-2">Email address
              <input className={field} type="email" name="email" autoComplete="email" required maxLength={254} />
            </label>
            <label className="sm:col-span-2">Role or area of interest
              <input className={field} name="role" value={role} onChange={e => setRole(e.target.value)} list="career-roles" required pattern=".*\S.*" maxLength={120} placeholder="Choose a role or enter your own" />
              <datalist id="career-roles">
                {openings.map(job => <option key={job.title} value={job.title} />)}
                <option value="General application" />
              </datalist>
            </label>
            <label className="sm:col-span-2">About yourself (optional)
              <textarea className={field} rows={4} name="message" maxLength={2000} placeholder="Tell us about your skills, training or experience." />
            </label>
            <div className="min-w-0 sm:col-span-2">
              <label htmlFor="resume">Résumé link (Google Drive or Google Docs)</label>
              <p id="resume-help" className="mt-1 font-normal text-gray-600">
                Open your résumé, select Share and copy the link. Give the hiring team viewer access to this file only.
              </p>
              <input type="url" id="resume" name="resumeLink" required maxLength={2048}
                placeholder="https://drive.google.com/file/d/…" className={field}
                aria-describedby="resume-help resume-error" aria-invalid={!!error}
                onChange={() => setError("")} />
              <p id="resume-error" role="alert" className="mt-1 text-red-800">{error}</p>
            </div>
            <label className="flex items-start gap-3 font-normal leading-relaxed sm:col-span-2">
              <input type="checkbox" name="consent" value="Yes" required className="mt-1 size-4 shrink-0 accent-emerald-700" />
              I agree to share my details and résumé link with Ashmiti Enterprise through Formspree for recruitment purposes.
            </label>
            {status === "failed" && <p role="alert" className="text-red-800 sm:col-span-2">
              We couldn’t confirm your submission. Your entries are still here. Try again or
              {" "}<a className="underline" href={business.phoneHref}>call us at {business.phone}</a> for help.
            </p>}
            <button disabled={!!error} className="rounded-lg bg-emerald-800 px-5 py-3.5 font-semibold text-white hover:bg-emerald-900 disabled:opacity-60 sm:col-span-2">
              {status === "sending" ? "Submitting…" : "Submit application"}
            </button>
          </fieldset>
        </>}
      </form>
    </div>
  );
}
