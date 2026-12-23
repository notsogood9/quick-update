"use client";
import EnquiryDialog from "./EnquiryDialog";
type Props = {
  open: boolean;
  onClose: () => void;
  defaultType?: string;
  defaultPhone?: string;
  title?: string;
  defaultProduct?: string;
  defaultModel?: string;
  isProductForm?: boolean;
};
export default function BecomeClientModal({
  open,
  onClose,
  defaultType = '',
  defaultPhone = '',
  title = 'Discuss your requirements',
  defaultProduct = '',
  defaultModel = '',
  isProductForm = false,
}: Props) {
  return (
    <EnquiryDialog
      open={open}
      onClose={onClose}
      title={title}
      defaultService={defaultType}
      defaultPhone={defaultPhone}
      defaultProduct={defaultProduct}
      defaultModel={defaultModel}
      isProductForm={isProductForm}
    />
  );
}
