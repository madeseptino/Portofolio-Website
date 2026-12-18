"use client";

import { useEffect, useRef } from "react";
import { COVER_HEIGHT, COVER_WIDTH, drawCharacterCover } from "@/lib/coverArt";

/** Sampul sementara dari karakter, dipakai selama `cover` proyek masih kosong. */
export function CharacterCover({ projectId }: { projectId: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let isCancelled = false;
    // Canvas tidak bisa membaca var(--font-...), jadi ambil nama font hasil hitungan browser.
    const fontFamily = getComputedStyle(canvas).fontFamily;

    document.fonts
      .load(`500 13px ${fontFamily}`)
      .catch(() => undefined) // font cadangan tetap bisa dipakai
      .then(() => {
        if (!isCancelled) drawCharacterCover(canvas, projectId, fontFamily);
      });

    return () => {
      isCancelled = true;
    };
  }, [projectId]);

  return (
    <canvas
      ref={canvasRef}
      width={COVER_WIDTH}
      height={COVER_HEIGHT}
      aria-hidden="true"
      className="block size-full object-cover font-mono"
    />
  );
}
