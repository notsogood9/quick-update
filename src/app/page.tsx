import { pageMetadata } from '@/lib/seo';
import PagesHome from "./pages/home";

export default function RootPage() {
  return <PagesHome />;
}

export const metadata = pageMetadata(
  "Printer Rentals & IT Services in Vadodara, Gujarat",
  "Rent printers, copiers and computers in Vadodara, Gujarat. Ask Ashmiti Enterprise about toner cartridge exchange, refilling and annual maintenance plans.",
  "/"
);
