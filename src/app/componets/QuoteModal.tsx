"use client";
import EnquiryDialog from "./EnquiryDialog";
export default function QuoteModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  return <EnquiryDialog open={isOpen} onClose={onClose} title="Request a custom quote" />;
}
