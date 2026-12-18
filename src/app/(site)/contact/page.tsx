import type { Metadata } from "next";
import { contactLink } from "@/data/site";

export const metadata: Metadata = { title: "Contact" };

/** Form dan link kontak dibuat di tahap 5. */
export default function ContactPage() {
  return (
    <main className="min-h-[calc(100svh-90px)] pt-[72px]">
      <div className="page-width py-[clamp(48px,7vw,104px)]">
        <h1 className="text-[clamp(46px,8vw,104px)] leading-[0.95] font-medium tracking-[-0.045em]">
          {contactLink.label}
        </h1>
      </div>
    </main>
  );
}
