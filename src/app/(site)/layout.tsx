import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

/** Dipakai semua halaman kecuali /cv/print, yang berada di luar folder (site). */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
