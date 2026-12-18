"use client";

import { useEffect, useId, useRef, useState } from "react";
import { projects } from "@/data/site";
import { layoutCards } from "@/lib/workLayout";
import { WorkCard } from "./WorkCard";

/** Setelah dibuka, bagian atas kartu berhenti di bawah navbar (72 px) dengan jarak 20 px. */
const SCROLL_OFFSET = 92;

interface Size {
  width: number;
  viewportHeight: number;
}

/** Kartu proyek. Posisi kartu dihitung di src/lib/workLayout.ts. */
export function WorkGrid() {
  const idPrefix = useId();
  const areaRef = useRef<HTMLDivElement>(null);
  const detailRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [size, setSize] = useState<Size | null>(null);
  const [detailHeights, setDetailHeights] = useState<number[]>(() => projects.map(() => 0));

  useEffect(() => {
    const area = areaRef.current;
    if (!area) return;

    const measureSize = () => {
      const next = { width: area.clientWidth, viewportHeight: window.innerHeight };
      setSize((prev) =>
        prev && prev.width === next.width && prev.viewportHeight === next.viewportHeight ? prev : next,
      );
    };
    const measureDetails = () => {
      const next = detailRefs.current.map((element) => element?.offsetHeight ?? 0);
      setDetailHeights((prev) => (prev.every((height, i) => height === next[i]) ? prev : next));
    };

    const areaObserver = new ResizeObserver(measureSize);
    const detailObserver = new ResizeObserver(measureDetails);
    areaObserver.observe(area);
    for (const element of detailRefs.current) if (element) detailObserver.observe(element);
    window.addEventListener("resize", measureSize);
    return () => {
      areaObserver.disconnect();
      detailObserver.disconnect();
      window.removeEventListener("resize", measureSize);
    };
  }, []);

  const getLayout = (open: number | null) =>
    size && size.width > 0
      ? layoutCards({ count: projects.length, openIndex: open, detailHeights, ...size })
      : null;
  const layout = getLayout(openIndex);

  const toggle = (index: number) => {
    const nextOpen = openIndex === index ? null : index;
    setOpenIndex(nextOpen);

    const nextLayout = getLayout(nextOpen);
    const area = areaRef.current;
    if (nextOpen === null || !nextLayout || !area) return;
    // Posisi akhir sudah diketahui, jadi halaman bisa langsung digulir ke sana.
    // Gulirannya halus karena scroll-behavior di globals.css.
    const areaTop = area.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: areaTop + nextLayout.cards[nextOpen].top - SCROLL_OFFSET });
  };

  return (
    // Sebelum lebar diketahui, kartu disusun grid CSS dengan aturan kolom yang sama.
    <div ref={areaRef} className="@container">
      <div
        className={
          layout
            ? "relative transition-[height] duration-600 ease-move"
            : "grid gap-4 @min-[620px]:grid-cols-2 @min-[620px]:gap-[22px]"
        }
        style={layout ? { height: layout.height } : undefined}
      >
        {projects.map((project, index) => (
          <WorkCard
            key={project.id}
            project={project}
            box={layout ? layout.cards[index] : null}
            isOpen={index === openIndex}
            onToggle={() => toggle(index)}
            detailId={`${idPrefix}-detail-${index}`}
            detailRef={(element) => {
              detailRefs.current[index] = element;
            }}
          />
        ))}
      </div>
    </div>
  );
}
