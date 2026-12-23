"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { RotateCw } from "lucide-react";
import styles from "./featured.module.css";

type Plan = {
  id: number;
  title: string;
  description: string;
  features: string[];
  image: string;
  alt: string;
  price: string;
  action: string;
  link: string;
};

export default function PlanCard({ plan }: { plan: Plan }) {
  const [open, setOpen] = useState(false);
  return (
    <article className="flex min-w-0 flex-col rounded-2xl border border-emerald-100 bg-white p-2 shadow-sm">
      <div className={styles.stage} data-open={open}
        onPointerEnter={event => { if (event.pointerType === "mouse") setOpen(true); }}
        onPointerLeave={event => { if (event.pointerType === "mouse") setOpen(false); }}>
        <div className={styles.faces}>
          <div className={styles.front} aria-hidden={open}>
            <Image src={plan.image} alt={plan.alt} fill sizes="(min-width: 1024px) 390px, (min-width: 640px) 50vw, 100vw"
              className={plan.id === 1 ? "object-contain" : "object-cover"} />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/90 to-transparent px-5 pb-5 pt-16 text-white">
              <h3>{plan.title}</h3>
              <span className="mt-2 flex items-center gap-2 text-sm text-emerald-200"><RotateCw size={16} /> View details</span>
            </div>
          </div>
          <div className={styles.back} aria-hidden={!open} id={`plan-details-${plan.id}`}>
            <h3>{plan.title}</h3>
            <p className="text-sm leading-relaxed">{plan.description}</p>
            <ul className="list-disc space-y-1 pl-4 text-sm marker:text-emerald-600">
              {plan.features.map(feature => <li key={feature}>{feature}</li>)}
            </ul>
            <strong className="text-sm text-emerald-900">{plan.price}</strong>
            <span className="mt-auto flex items-center gap-2 text-sm text-emerald-800"><RotateCw size={16} /> Show photo</span>
          </div>
        </div>
        <button type="button" aria-expanded={open} aria-controls={`plan-details-${plan.id}`}
          aria-label={`${open ? "Show photo" : "View details"} for ${plan.title}`}
          className="absolute inset-0 cursor-pointer rounded-xl"
          onClick={() => setOpen(!open)}
          onKeyDown={event => { if (event.key === "Escape") setOpen(false); }} />
      </div>
      <Link href={plan.link} className="mt-2 rounded-xl bg-emerald-700 px-3 py-3 text-center text-sm font-semibold text-white hover:bg-emerald-800">
        {plan.action}
      </Link>
    </article>
  );
}
