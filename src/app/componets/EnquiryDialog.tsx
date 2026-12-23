"use client";
import { useEffect, useId, useRef } from "react";
import EnquiryForm from "./EnquiryForm";
export default function EnquiryDialog({
  open,
  onClose,
  title,
  defaultService = "",
  defaultPhone = "",
  defaultProduct = "",
  defaultModel = "",
  isProductForm = false,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  defaultService?: string;
  defaultPhone?: string;
  defaultProduct?: string;
  defaultModel?: string;
  isProductForm?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);
  return <dialog ref={ref} aria-labelledby={id} onCancel={onClose} onClose={onClose} className="fixed inset-0 m-auto max-h-[90dvh] w-[92vw] max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 text-gray-900 shadow-xl backdrop:bg-black/60">
    <div className="flex justify-between gap-4 items-center mb-5"><h2 id={id} className="text-xl font-bold">{title}</h2><button type="button" autoFocus onClick={onClose} aria-label="Close enquiry" className="rounded-lg px-3 py-2 bg-gray-100">✕</button></div>
    {open && (
      <EnquiryForm
        key={`${title}-${defaultService}-${defaultProduct}-${defaultModel}`}
        source={title}
        defaultService={defaultService}
        defaultPhone={defaultPhone}
        defaultProduct={defaultProduct}
        defaultModel={defaultModel}
        isProductForm={isProductForm}
      />
    )}
  </dialog>;
}
