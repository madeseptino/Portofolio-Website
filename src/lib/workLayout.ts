/**
 * Menghitung posisi kartu Work. Tidak bergantung pada React, jadi mudah dicoba sendiri.
 * Aturannya dari docs/SPEC.md bagian 5.
 */

/** Lebar area kartu di bawah angka ini memakai satu kolom. */
export const SINGLE_COLUMN_BELOW = 620;
/** Tinggi baris nama dan kategori di bawah sampul. */
const TITLE_HEIGHT = 88;
/** Garis tepi atas dan bawah kartu, masing-masing 1 px. */
const BORDER = 2;
/** Sampul kartu tertutup setinggi 60% lebarnya. */
const COVER_RATIO = 0.6;

export interface CardBox {
  left: number;
  top: number;
  width: number;
  height: number;
  coverHeight: number;
}

export interface WorkLayout {
  cards: CardBox[];
  height: number;
}

/** Satu baris berisi nomor kartu. `null` berarti tempat kosong. */
type Row = (number | null)[];

/**
 * Susunan baris dua kolom. Setiap kartu tetap di kolom asalnya. Kartu yang dibuka
 * mengambil satu baris penuh di barisnya, lalu kartu lain dari baris itu dan baris
 * di bawahnya turun mengisi kolom masing-masing. Hasilnya sama dengan tabel di SPEC.
 */
export function getRows(count: number, openIndex: number | null): Row[] {
  const rows: Row[] = [];
  for (let i = 0; i < count; i += 2) rows.push(i + 1 < count ? [i, i + 1] : [i]);
  if (openIndex === null) return rows;

  const openRow = Math.floor(openIndex / 2);
  const leftColumn: number[] = [];
  const rightColumn: number[] = [];
  for (let i = openRow * 2; i < count; i++) {
    if (i === openIndex) continue;
    (i % 2 === 0 ? leftColumn : rightColumn).push(i);
  }

  const result: Row[] = [...rows.slice(0, openRow), [openIndex]];
  while (leftColumn.length || rightColumn.length) {
    result.push([leftColumn.shift() ?? null, rightColumn.shift() ?? null]);
  }
  return result;
}

interface LayoutInput {
  count: number;
  openIndex: number | null;
  /** Lebar area kartu. */
  width: number;
  viewportHeight: number;
  /** Tinggi isi detail tiap kartu (deskripsi, tech, tools, link). */
  detailHeights: number[];
}

export function layoutCards({ count, openIndex, width, viewportHeight, detailHeights }: LayoutInput): WorkLayout {
  const isSingleColumn = width < SINGLE_COLUMN_BELOW;
  const gap = isSingleColumn ? 16 : 22;
  const halfWidth = (width - gap) / 2;
  const rows: Row[] = isSingleColumn
    ? Array.from({ length: count }, (_, i) => [i])
    : getRows(count, openIndex);

  const cards: CardBox[] = [];
  let top = 0;
  for (const row of rows) {
    let rowHeight = 0;
    row.forEach((index, column) => {
      if (index === null) return;
      const isOpen = index === openIndex;
      const cardWidth = row.length > 1 ? halfWidth : width;
      // Di desktop sampul kartu terbuka dibatasi supaya tidak melebihi layar. Di HP tetap.
      const coverHeight = Math.round(
        isOpen && !isSingleColumn ? Math.min(width * 0.46, viewportHeight * 0.56) : cardWidth * COVER_RATIO,
      );
      const height = coverHeight + TITLE_HEIGHT + BORDER + (isOpen ? detailHeights[index] : 0);
      cards[index] = { left: column * (halfWidth + gap), top, width: cardWidth, height, coverHeight };
      rowHeight = Math.max(rowHeight, height);
    });
    top += rowHeight + gap;
  }

  return { cards, height: Math.max(0, top - gap) };
}
