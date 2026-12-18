"use client";

import { useRef } from "react";
import { profile } from "@/data/site";
import { BlackHole } from "./BlackHole";

/** Nama dan jabatan di atas black hole. */
export function Hero() {
  const nameRef = useRef<HTMLHeadingElement>(null);
  const tagsRef = useRef<HTMLDivElement>(null);
  const [firstName, lastName] = profile.name.split(" ");

  return (
    <section className="@container relative h-[min(100svh,1000px)] min-h-[560px] overflow-hidden">
      <BlackHole nameRef={nameRef} tagsRef={tagsRef} />
      <h1
        ref={nameRef}
        className="intro-text absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-[21.5cqw] leading-[0.92] font-semibold tracking-[-0.045em] uppercase desktop:text-[13.6cqw]"
      >
        <span className="block desktop:inline">{firstName}</span>{" "}
        <span className="block desktop:inline">{lastName}</span>
      </h1>
      <div
        ref={tagsRef}
        className="intro-text absolute inset-x-[max(16px,4vw)] bottom-7 flex justify-between text-[clamp(14px,1.5vw,20px)]"
      >
        {profile.roles.map((role) => (
          <span key={role}>{role}</span>
        ))}
      </div>
    </section>
  );
}
