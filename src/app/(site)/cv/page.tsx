import type { Metadata } from "next";
import { profile } from "@/data/site";

export const metadata: Metadata = { title: "CV" };

/** Isi CV dibuat di tahap 6. */
export default function CvPage() {
  return (
    <main className="min-h-[calc(100svh-90px)] pt-[72px]">
      <div className="page-width py-[clamp(48px,7vw,104px)]">
        <h1 className="text-[clamp(44px,7.4vw,96px)] leading-[0.92] font-semibold tracking-[-0.045em]">
          {profile.name}
        </h1>
        <p className="mt-3.5 text-xl text-gold-light">{profile.roles.join(" and ")}</p>
      </div>
    </main>
  );
}
