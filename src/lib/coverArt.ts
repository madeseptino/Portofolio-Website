/**
 * Sampul sementara dari karakter, dipakai selama proyek belum punya screenshot.
 * Setiap gambar adalah fungsi kecerahan (0 sampai 1) untuk titik x 0..2 dan y 0..1.
 */

type Art = (x: number, y: number) => number;

const WIDTH = 1240;
const HEIGHT = 620;
const CELL_WIDTH = 9;
const CELL_HEIGHT = 14;
const BACKGROUND = "#0b0907";
const SHADES = ["#3a332a", "#62584a", "#948873", "#c9bca4", "#f7f3ea"];
const GLYPHS = "SEPTINOBUDI01<>{}/=+*#$%&?7392";

const hash = (n: number) => {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
};

/** Titik berada di dalam kotak. */
const inBox = (x: number, y: number, left: number, top: number, w: number, h: number) =>
  x > left && x < left + w && y > top && y < top + h;

/** Titik berada di garis tepi kotak setebal `t`. */
const onEdge = (x: number, y: number, left: number, top: number, w: number, h: number, t: number) =>
  inBox(x, y, left, top, w, h) && !inBox(x, y, left + t, top + t, w - 2 * t, h - 2 * t);

const SPRITE = ["00111100", "01111110", "01011010", "01111110", "00111100", "11111111", "00111100", "01100110"];
const GROUND = [0.78, 0.78, 0.68, 0.68, 0.82, 0.82, 0.6, 0.6, 0.72, 0.72, 0.86, 0.86, 0.7];

/** Game platformer: matahari, tanah bertingkat, dua pijakan, dan tokoh. */
const game: Art = (x, y) => {
  const sunDistance = Math.hypot(x - 1.42, y - 0.36);
  let b =
    sunDistance < 0.2
      ? Math.floor(y * 26) % 3
        ? 0.95
        : 0.25
      : Math.exp(-((sunDistance - 0.2) * 5)) * 0.18;

  const ground = GROUND[Math.floor(x * 6.4)] ?? 0.8;
  if (y > ground) b = y < ground + 0.035 ? 0.9 : 0.22 + 0.2 * hash(Math.floor(x * 18) + Math.floor(y * 18) * 31);
  if (inBox(x, y, 0.98, 0.36, 0.22, 0.035)) b = 0.8;
  if (inBox(x, y, 0.5, 0.34, 0.2, 0.035)) b = 0.8;

  const column = Math.floor((x - 0.36) / 0.026);
  const row = Math.floor((y - 0.472) / 0.026);
  if (SPRITE[row]?.[column] === "1") b = 1;
  return b;
};

/** Dashboard web: jendela, menu samping, kartu angka, grafik batang, dan daftar. */
const dashboard: Art = (x, y) => {
  if (onEdge(x, y, 0.28, 0.14, 1.44, 0.72, 0.014)) return 0.6;
  let b = 0;
  if (inBox(x, y, 0.28, 0.14, 0.24, 0.72)) {
    const isMenuLine = Math.abs(((y * 12) % 1) - 0.5) < 0.17 && x > 0.33 && x < 0.46 && y > 0.22 && y < 0.7;
    b = isMenuLine ? 0.65 : 0.12;
  }
  for (let i = 0; i < 3; i++) {
    if (onEdge(x, y, 0.58 + i * 0.37, 0.2, 0.33, 0.16, 0.01)) b = 0.45;
    if (inBox(x, y, 0.62 + i * 0.37, 0.255, 0.13, 0.045)) b = 0.95;
  }
  for (let i = 0; i < 9; i++) {
    const barHeight = 0.07 + 0.24 * hash(i + 4);
    if (inBox(x, y, 0.6 + i * 0.078, 0.8 - barHeight, 0.05, barHeight)) b = i === 6 ? 1 : 0.55;
  }
  for (let i = 0; i < 5; i++) {
    if (inBox(x, y, 1.36, 0.47 + i * 0.068, 0.28 - 0.1 * hash(i), 0.026)) b = 0.5;
  }
  return b;
};

/** Tiga layar aplikasi HP: galeri, profil, dan daftar. */
const mobileApp: Art = (x, y) => {
  let b = 0;
  const screens = [
    { left: 0.48, top: 0.17, kind: "gallery" },
    { left: 0.83, top: 0.07, kind: "profile" },
    { left: 1.18, top: 0.17, kind: "list" },
  ];
  for (const { left, top, kind } of screens) {
    if (onEdge(x, y, left, top, 0.32, 0.78, 0.016)) {
      b = 0.75;
      continue;
    }
    if (!inBox(x, y, left, top, 0.32, 0.78)) continue;
    const u = x - left;
    const v = y - top;
    b = 0.05;
    if (kind === "profile") {
      if (Math.hypot(u - 0.16, v - 0.22) < 0.085) b = 0.95;
      if (inBox(u, v, 0.06, 0.38, 0.2, 0.035)) b = 0.8;
      for (let i = 0; i < 3; i++) if (inBox(u, v, 0.04, 0.47 + i * 0.085, 0.24, 0.055)) b = 0.35;
    } else if (kind === "gallery") {
      if (inBox(u, v, 0.04, 0.09, 0.24, 0.2)) b = 0.5;
      for (let i = 0; i < 4; i++) {
        if (inBox(u, v, 0.04 + (i % 2) * 0.125, 0.33 + Math.floor(i / 2) * 0.16, 0.11, 0.13)) b = i === 0 ? 0.5 : 0.35;
      }
    } else {
      for (let i = 0; i < 5; i++) {
        if (Math.hypot(u - 0.065, v - 0.14 - i * 0.12) < 0.026) b = 0.8;
        if (inBox(u, v, 0.11, 0.12 + i * 0.12, 0.16, 0.035)) b = 0.45;
      }
    }
  }
  return b;
};

/** Peta: garis kontur dan tiga penanda lokasi. */
const map: Art = (x, y) => {
  const hill = (cx: number, cy: number, spread: number, peak: number) =>
    peak * Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / spread);
  const height =
    hill(0.6, 0.35, 0.09, 1) +
    hill(1.35, 0.6, 0.16, 1.15) +
    hill(1.75, 0.15, 0.05, 0.6) +
    hill(0.2, 0.85, 0.07, 0.6) +
    0.06 * Math.sin(x * 9 + y * 4);
  let b = (height * 8) % 1 < 0.24 ? 0.28 + height * 0.4 : 0.03;

  const pins = [
    { cx: 1.32, cy: 0.52, r: 0.085 },
    { cx: 0.62, cy: 0.3, r: 0.05 },
    { cx: 1.72, cy: 0.75, r: 0.05 },
  ];
  for (const { cx, cy, r } of pins) {
    const distance = Math.hypot(x - cx, y - cy);
    const tip = cy + r * 2.1;
    if (distance < r) b = distance < r * 0.4 ? 0 : 1;
    else if (y > cy && y < tip && Math.abs(x - cx) < (tip - y) * 0.45) b = 1;
    else if (distance < r * 1.3) b = 0;
  }
  return b;
};

/** Gambar untuk tiap `id` proyek di src/data/site.ts. */
const ART_BY_PROJECT: Record<string, Art> = {
  "nikas-tomorrow": game,
  "elite-muda": dashboard,
  "just-do-it": mobileApp,
  "public-report": map,
};

/** Proyek baru yang belum punya gambar khusus memakai tekstur titik. */
const dots: Art = (x, y) => 0.05 + 0.1 * hash(Math.floor(x * 60) + Math.floor(y * 60) * 131);

export const COVER_WIDTH = WIDTH;
export const COVER_HEIGHT = HEIGHT;

export function drawCharacterCover(canvas: HTMLCanvasElement, projectId: string, fontFamily: string) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const art = ART_BY_PROJECT[projectId] ?? dots;

  ctx.fillStyle = BACKGROUND;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  ctx.font = `500 13px ${fontFamily}`;
  ctx.textBaseline = "top";

  for (let row = 0; row * CELL_HEIGHT < HEIGHT; row++) {
    for (let column = 0; column * CELL_WIDTH < WIDTH; column++) {
      const b = art(((column + 0.5) * CELL_WIDTH) / HEIGHT, ((row + 0.5) * CELL_HEIGHT) / HEIGHT);
      if (b < 0.03) continue;
      const id = column * 131 + row * 977;
      const glyph = b < 0.1 ? "." : b < 0.2 ? ":" : GLYPHS[Math.floor(hash(id) * GLYPHS.length)];
      ctx.fillStyle = SHADES[Math.min(4, Math.floor(b * 5))];
      ctx.fillText(glyph, column * CELL_WIDTH, row * CELL_HEIGHT);
    }
  }
}
