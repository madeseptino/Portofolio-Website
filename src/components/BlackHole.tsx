"use client";

import { useEffect, useRef, type RefObject } from "react";
import {
  createBlackHole,
  type BlackHole as BlackHoleInstance,
  type BlackHoleMap,
} from "@/lib/blackhole/renderer";
import { hasSeenIntro, markIntroSeen } from "@/lib/blackhole/introSession";

/** Sampai lebar ini dipakai data versi HP. Sama dengan batas di renderer. */
const MOBILE_MAX_WIDTH = 700;
/** Di HP, perubahan tinggi sekecil ini biasanya hanya bilah alamat browser. */
const ADDRESS_BAR_HEIGHT = 120;

type Variant = "mobile" | "desktop";

const getVariant = (width: number): Variant => (width <= MOBILE_MAX_WIDTH ? "mobile" : "desktop");

async function loadMap(variant: Variant): Promise<BlackHoleMap> {
  const response = await fetch(`/blackhole/${variant}.json`);
  if (!response.ok) throw new Error(`Data black hole gagal dimuat (${response.status})`);
  return response.json();
}

/** Menunggu font nama dan font karakter. Kalau gagal, font cadangan tetap bisa dipakai. */
async function loadFonts(nameFont: string, glyphFont: string) {
  await Promise.allSettled([
    document.fonts.load(`600 80px ${nameFont}`),
    document.fonts.load(`500 12px ${glyphFont}`),
  ]);
}

/**
 * true kalau cadangan .intro-text di globals.css sudah mulai memunculkan teks,
 * misalnya karena data dimuat terlalu lama. Jedanya dibaca dari CSS itu sendiri.
 */
function hasFallbackStarted(el: HTMLElement): boolean {
  return el.getAnimations().some((animation) => {
    const timing = animation.effect?.getComputedTiming();
    return Number(timing?.localTime) >= (timing?.delay ?? 0);
  });
}

interface BlackHoleProps {
  /** Elemen nama. Lebarnya menentukan ukuran black hole. */
  nameRef: RefObject<HTMLElement | null>;
  /** Elemen berisi dua jabatan. */
  tagsRef: RefObject<HTMLElement | null>;
}

/** Menghubungkan renderer dengan halaman: data, font, ukuran layar, dan scroll. */
export function BlackHole({ nameRef, tagsRef }: BlackHoleProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const nameEl = nameRef.current;
    const tagsEl = tagsRef.current;
    if (!canvas || !nameEl || !tagsEl) return;

    let blackHole: BlackHoleInstance | null = null;
    let variant = getVariant(canvas.clientWidth);
    let drawnWidth = 0;
    let drawnHeight = 0;
    let isVisible = true;
    // Naik setiap kali black hole dibuat ulang atau dilepas, supaya hasil muat yang
    // sudah kedaluwarsa diabaikan dan tidak pernah ada dua animasi sekaligus.
    let buildId = 0;

    // Dipanggil setiap frame, jadi gayanya diatur langsung tanpa state React.
    const reveal = (nameOpacity: number, tagsOpacity: number) => {
      nameEl.style.animation = "none"; // mengambil alih dari .intro-text di globals.css
      tagsEl.style.animation = "none";
      nameEl.style.opacity = String(nameOpacity);
      tagsEl.style.opacity = String(tagsOpacity);
    };

    const build = async () => {
      const currentBuild = ++buildId;
      blackHole?.destroy();
      blackHole = null;
      variant = getVariant(canvas.clientWidth);

      // Canvas tidak bisa membaca var(--font-...), jadi ambil nama font hasil hitungan browser.
      const glyphFont = getComputedStyle(canvas).fontFamily;
      const nameFont = getComputedStyle(nameEl).fontFamily;

      try {
        const [map] = await Promise.all([loadMap(variant), loadFonts(nameFont, glyphFont)]);
        if (currentBuild !== buildId) return;

        // Kalau nama sudah terlanjur tampil karena koneksi lambat, jangan disembunyikan lagi.
        const playsIntro = !hasFallbackStarted(nameEl) && !hasSeenIntro();
        drawnWidth = canvas.clientWidth;
        drawnHeight = canvas.clientHeight;
        blackHole = createBlackHole({
          canvas,
          nameEl,
          map,
          fontFamily: glyphFont,
          intro: playsIntro,
          reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
          onReveal: (nameOpacity, tagsOpacity) => {
            reveal(nameOpacity, tagsOpacity);
            // Nama baru muncul setelah ledakan, jadi di sini ledakannya pasti sudah diputar.
            if (playsIntro && nameOpacity > 0) markIntroSeen();
          },
        });
        blackHole.setVisible(isVisible);
      } catch (error) {
        if (currentBuild !== buildId) return;
        console.error(error);
        reveal(1, 1);
      }
    };

    const handleResize = () => {
      if (getVariant(canvas.clientWidth) !== variant) {
        void build();
        return;
      }
      if (!blackHole) return;

      const widthChanged = canvas.clientWidth !== drawnWidth;
      const heightChange = Math.abs(canvas.clientHeight - drawnHeight);
      const ignoredHeight = variant === "mobile" ? ADDRESS_BAR_HEIGHT : 0;
      if (!widthChanged && heightChange <= ignoredHeight) return;

      drawnWidth = canvas.clientWidth;
      drawnHeight = canvas.clientHeight;
      blackHole.resize();
    };

    const fadeOnScroll = () => {
      const progress = window.scrollY / canvas.clientHeight;
      canvas.style.opacity = String(Math.max(0, 1 - progress * 1.15));
    };

    if (hasSeenIntro()) reveal(1, 1);
    fadeOnScroll();
    void build();

    const visibilityObserver = new IntersectionObserver((entries) => {
      isVisible = entries[entries.length - 1].isIntersecting;
      blackHole?.setVisible(isVisible);
    });
    const resizeObserver = new ResizeObserver(handleResize);
    visibilityObserver.observe(canvas);
    resizeObserver.observe(canvas);
    window.addEventListener("scroll", fadeOnScroll, { passive: true });

    return () => {
      buildId++;
      blackHole?.destroy();
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("scroll", fadeOnScroll);
    };
  }, [nameRef, tagsRef]);

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 size-full font-mono" />;
}
