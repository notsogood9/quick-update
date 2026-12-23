"use client";

import EnquiryDialog from "./EnquiryDialog";

export type ProductSelection = {
  title?: string;
  productName: string;
  printerModel: string;
  service?: string;
};

type Props = {
  open: boolean;
  onClose: () => void;
  product: ProductSelection | null;
  defaultPhone?: string;
};

/** Modal wrapper for product sub-section enquiries with saved product name and prefilled equipment model. */
export default function ProductEnquiryModal({ open, onClose, product, defaultPhone = "" }: Props) {
  return (
    <EnquiryDialog
      open={open}
      onClose={onClose}
      title={product?.title || "Product Enquiry"}
      defaultService={product?.service || "Product Enquiry"}
      defaultPhone={defaultPhone}
      defaultProduct={product?.productName || ""}
      defaultModel={product?.printerModel || ""}
      isProductForm
    />
  );
}
