"use client";

import { useId, useState } from "react";
import { services } from "@/data/site";
import { PlusIcon } from "./PlusIcon";
import { TagGroup } from "./Tag";

/** Daftar service yang dibuka dengan klik. Hanya satu yang terbuka, baris lain meredup. */
export function ServiceList() {
  const idPrefix = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <ul className="border-b border-line">
      {services.map((service, index) => {
        const isOpen = index === openIndex;
        const isDimmed = openIndex !== null && !isOpen;
        const detailId = `${idPrefix}-service-${index}`;

        return (
          <li key={service.name} className="border-t border-line">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={detailId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className={`flex w-full items-center justify-between gap-4 py-[clamp(18px,2.6vw,34px)] text-left text-[clamp(28px,6vw,76px)] leading-[1.02] font-medium tracking-[-0.04em] transition-colors duration-250 ${
                  isDimmed ? "text-[#6f675b]" : ""
                }`}
              >
                {service.name}
                <PlusIcon isOpen={isOpen} />
              </button>
            </h3>

            {/* Tinggi baris grid bergerak dari 0fr ke 1fr. Saat tertutup, isinya tidak bisa difokus. */}
            <div
              id={detailId}
              className={`grid transition-[grid-template-rows,visibility] duration-500 ease-move ${
                isOpen ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <div className="grid gap-x-12 gap-y-7 pt-1 pb-11 desktop:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                  <p className="max-w-[32ch] text-[clamp(18px,1.9vw,23px)] leading-[1.4]">{service.description}</p>
                  <div className="grid content-start gap-[22px]">
                    <TagGroup title="Skill" items={service.skills} />
                    <TagGroup title="Tech" items={service.tech} />
                    <TagGroup title="Tools" items={service.tools} />
                  </div>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
