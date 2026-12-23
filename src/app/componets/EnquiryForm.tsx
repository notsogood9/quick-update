"use client";
import { useEffect, useId, useRef, useState } from "react";
import { business } from "@/lib/business";
import { submitEnquiry } from "@/lib/submit-enquiry";
import { callbackDays, callbackSlots, callbackValid } from "@/lib/callback";
export type EnquiryFormProps = {
  source?: string;
  defaultService?: string;
  defaultPhone?: string;
  defaultProduct?: string;
  defaultModel?: string;
  isProductForm?: boolean;
};

export default function EnquiryForm({
  source = "Contact",
  defaultService = "",
  defaultPhone = "",
  defaultProduct = "",
  defaultModel = "",
  isProductForm = false,
}: EnquiryFormProps) {
  const id = useId();
  const pending = useRef(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [now, setNow] = useState<Date | null>(null);
  const [day, setDay] = useState("");
  const [slot, setSlot] = useState("");
  const [requirement, setRequirement] = useState("");
  const [selectedService, setSelectedService] = useState(defaultService);
  const [rentalTenure, setRentalTenure] = useState("");
  const [productName, setProductName] = useState(defaultProduct);
  const [printerModels, setPrinterModels] = useState(defaultModel);
  useEffect(() => { const refresh = () => setNow(new Date()); refresh(); const timer = setInterval(refresh, 30000); return () => clearInterval(timer); }, []);
  const days = now ? callbackDays(now) : [];
  const validDay = days.some(d => d.value === day) ? day : "";
  const validSlot = now && callbackValid(validDay, slot, now) ? slot : "";
  const input = "w-full rounded-lg border border-gray-300 px-3 py-3 text-gray-900 focus:border-emerald-600";
  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current || status === "success") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("_gotcha")) { setStatus("error"); setMessage("Please contact us by phone or email."); return; }
    if (slot && !callbackValid(day, slot)) { setStatus("error"); setMessage("That callback slot has passed. Please select another slot or clear the callback preference."); setSlot(""); setNow(new Date()); return; }
    data.set("preferredCallbackTime", validDay ? `${validDay}${validSlot ? ` ${callbackSlots.find(s => s.value === validSlot)?.label}` : ' — time flexible'} (IST)` : "No preference");
    pending.current = true; setStatus("sending"); setMessage("");
    try {
      await submitEnquiry(business.formEndpoint, data);
      setStatus("success"); setMessage("Your enquiry has been received by our enquiry service. Our team will review your requirements.");
      form.reset(); setDay(""); setSlot(""); setRequirement("");
      setSelectedService(defaultService); setRentalTenure("");
      setProductName(defaultProduct); setPrinterModels(defaultModel);
      window.dispatchEvent(new CustomEvent("ashmiti:enquiry-success", { detail: { source } }));
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error && error.name !== "TimeoutError" && error.name !== "TypeError" ? error.message : "We could not confirm delivery. Your details are still here. Please call or email us before submitting again.");
    } finally { pending.current = false; }
  }
  return <form action={business.formEndpoint} method="POST" onSubmit={handleSubmit} className="enquiry-form space-y-4">
    <input type="hidden" name="source" value={source} />
    <input type="hidden" name="_subject" value={productName ? `Website enquiry: ${source} — ${productName}` : `Website enquiry: ${source}`} />
    <div hidden aria-hidden="true"><label>Leave empty<input name="_gotcha" tabIndex={-1} autoComplete="off" /></label></div>
    <fieldset disabled={status === "sending" || status === "success"} className="space-y-4 disabled:opacity-70">
      {(isProductForm || productName) && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
          <label htmlFor={`${id}-product`} className="block text-sm font-semibold text-emerald-950 mb-1">Product name</label>
          <input
            className={`${input} bg-white`}
            id={`${id}-product`}
            name="productName"
            value={productName}
            onChange={e => setProductName(e.target.value)}
            maxLength={250}
            placeholder="Product or cartridge name"
          />
          <p className="mt-1.5 text-xs text-emerald-800">
            {defaultProduct ? "Saved from your selected product. You can edit it if needed." : "Enter the product you are enquiring about."}
          </p>
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label htmlFor={`${id}-name`} className="block text-sm font-semibold mb-1">Full name *</label><input className={input} id={`${id}-name`} name="name" required maxLength={120} autoComplete="name" /></div>
        <div><label htmlFor={`${id}-email`} className="block text-sm font-semibold mb-1">Email *</label><input className={input} id={`${id}-email`} name="email" type="email" required maxLength={254} autoComplete="email" /></div>
        <div><label htmlFor={`${id}-phone`} className="block text-sm font-semibold mb-1">Phone *</label><input className={input} id={`${id}-phone`} name="phone" type="tel" required minLength={7} maxLength={30} autoComplete="tel" defaultValue={defaultPhone} /></div>
        <div><label htmlFor={`${id}-company`} className="block text-sm font-semibold mb-1">Company</label><input className={input} id={`${id}-company`} name="company" maxLength={180} autoComplete="organization" /></div>
      </div>
      <div><label htmlFor={`${id}-service`} className="block text-sm font-semibold mb-1">Service *</label><select className={input} id={`${id}-service`} name="service" required value={selectedService} onChange={e => setSelectedService(e.target.value)}>
        <option value="">Choose a service</option>{["Consultation", "Service", "Product Enquiry", "Cartridge Refilling / Exchange", "Bulk Cartridge Supply", "Printer Rental", "Printer AMC / Repair", "Refurbished Products", "IT Equipment", "Other"].map(service => <option key={service}>{service}</option>)}
      </select></div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label htmlFor={`${id}-models`} className="block text-sm font-semibold mb-1">Printer / equipment model</label><input className={input} id={`${id}-models`} name="printerModels" maxLength={250} value={printerModels} onChange={e => setPrinterModels(e.target.value)} placeholder="Model and cartridge code, if known" /></div>
        <div><label htmlFor={`${id}-quantity`} className="block text-sm font-semibold mb-1">Quantity / monthly requirement</label><input className={input} id={`${id}-quantity`} name="quantity" maxLength={120} placeholder="e.g. 25 cartridges per month" /></div>
      </div>
      {selectedService === "Printer Rental" && (
        <div>
          <label htmlFor={`${id}-tenure`} className="block text-sm font-semibold mb-1">Rental tenure</label>
          <select className={input} id={`${id}-tenure`} name="rentalTenure" value={rentalTenure} onChange={e => setRentalTenure(e.target.value)}>
            <option value="">Select preferred rental tenure</option>
            <option value="1-3 months">1–3 months</option>
            <option value="3-6 months">3–6 months</option>
            <option value="6-12 months">6–12 months</option>
            <option value="1 year">1 year</option>
            <option value="2 years">2 years</option>
            <option value="3+ years">3+ years</option>
            <option value="Flexible / Need advice">Flexible / Need advice</option>
          </select>
        </div>
      )}
      <fieldset className="space-y-2"><legend className="text-sm font-semibold">Preferred callback time (optional)</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label htmlFor={`${id}-day`} className="block text-sm font-semibold mb-1">Day</label><select id={`${id}-day`} name="callbackDay" className={input} value={validDay} onChange={e => {setDay(e.target.value); setSlot(""); setNow(new Date());}}><option value="">No preference</option>{days.map(d => <option key={d.value} value={d.value}>{d.label}</option>)}</select></div>
          <div><label htmlFor={`${id}-slot`} className="block text-sm font-semibold mb-1">Time slot</label><select id={`${id}-slot`} name="callbackSlot" className={input} value={validSlot} disabled={!validDay} onChange={e => setSlot(e.target.value)}><option value="">Any available time</option>{callbackSlots.map(s => <option key={s.value} value={s.value} disabled={!now || !callbackValid(validDay,s.value,now)}>{s.label}</option>)}</select></div>
        </div><p className="text-xs text-gray-600">India Standard Time · Mon–Sat, 10 AM–6 PM. Sunday closed. Callback preferences are subject to confirmation.</p>
        {validDay && now && !callbackSlots.some(s => callbackValid(validDay,s.value,now)) && <p role="status" className="text-sm text-gray-600">No slots remain on this day. Choose another day or leave the time flexible.</p>}
      </fieldset>
      <div><label htmlFor={`${id}-message`} className="block text-sm font-semibold mb-1">Requirement (optional)</label>
        <div className="flex flex-wrap gap-2 mb-3" role="group" aria-label="Requirement suggestions">{["Cartridge refill", "New toner", "Printer rental", "Refurbished hardware", "Bulk order"].map(chip => <button type="button" key={chip} disabled={(requirement ? requirement.length + 2 : 0) + chip.length > 300} className="rounded-full border border-gray-300 px-3 py-1 text-sm disabled:opacity-50" onClick={() => setRequirement(current => current ? `${current}; ${chip}` : chip)}>{chip}</button>)}</div>
        <textarea className={input} id={`${id}-message`} name="message" rows={4} maxLength={300} value={requirement} onChange={e => setRequirement(e.target.value)} aria-describedby={`${id}-helper ${id}-count`} placeholder="Printer model, cartridge number, quantity, or rental duration" />
        <div className="flex flex-wrap justify-between gap-2 text-xs text-gray-600"><span id={`${id}-helper`}>Skip this if you&apos;d rather discuss it on the call.</span><span id={`${id}-count`}>{requirement.length}/300</span></div>
      </div>
      <p className="text-sm text-gray-600">Your details will be sent through our enquiry service so we can respond. Please do not include passwords or payment details.</p>
      <button type="submit" className="w-full rounded-lg bg-emerald-700 px-6 py-3 font-semibold text-white hover:bg-emerald-800">{status === "sending" ? "Sending…" : status === "success" ? "Enquiry received" : "Send enquiry"}</button>
    </fieldset>
    <p role="status" aria-live="polite" className={status === "error" ? "text-red-700" : "text-emerald-800"}>{message}</p>
    {status === "success" && <button type="button" className="underline text-emerald-800" onClick={() => { setStatus("idle"); setMessage(""); setSelectedService(defaultService); setRentalTenure(""); setProductName(defaultProduct); setPrinterModels(defaultModel); }}>Send another enquiry</button>}
    <p className="text-sm text-gray-600">You can also <a className="underline" href={business.phoneHref}>call {business.phone}</a> or <a className="underline" href={`mailto:${business.email}`}>email us</a>.</p>
  </form>;
}
