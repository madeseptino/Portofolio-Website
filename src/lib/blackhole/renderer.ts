/**
 * Menggambar dan memutar black hole dari data buatan tools/generate_blackhole.py.
 * Tidak bergantung pada React, jadi komponen cukup memanggil createBlackHole().
 */
export interface BlackHoleMap {
  cols: number;
  rows: number;
  step: number;
  aspect: number;
  /** [indeks, R*100, phi*1000, R*100, phi*1000, ...] */
  cells: number[][];
}

export interface BlackHoleOptions {
  canvas: HTMLCanvasElement;
  /** Elemen <h1> nama. Lebarnya menentukan ukuran black hole. */
  nameEl: HTMLElement;
  map: BlackHoleMap;
  /** Nama font monospace yang sudah dimuat. */
  fontFamily: string;
  /** false: lewati ledakan dan langsung tampil utuh. */
  intro: boolean;
  reducedMotion: boolean;
  /** Opasitas nama dan tag (0 sampai 1) selama pembuka. */
  onReveal: (name: number, tags: number) => void;
}

export interface BlackHole {
  resize: () => void;
  setVisible: (visible: boolean) => void;
  destroy: () => void;
}

interface Cell {
  x: number;
  y: number;
  hits: [number, number][];
  id: number;
  dim: number;
  dist: number;
  angle: number;
  star: boolean;
}

const GLYPHS = "SEPTINOBUDI01<>{}/=+*#$%&?7392";
const FAINT = ".:-·";
const GOLD = ["#4a2a10", "#7a4517", "#b06a22", "#dc9638", "#f5c469", "#fff0c8"];
const STAR = "#6d6354";
/** Detik saat ledakan dimulai. */
const FLASH = 1.7;
/** Lama ledakan sampai hanya piringan yang digambar. */
const SETTLE = 2.6;
const FRAME_MS = 38;
const MOBILE = 700;
const NAV_HEIGHT = 72;

const hash = (n: number) => {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
};
const smooth = (v: number) => {
  const c = Math.max(0, Math.min(1, v));
  return c * c * (3 - 2 * c);
};

/** Kecerahan satu titik piringan. Bagian dalam berputar lebih cepat. */
function luminance(R: number, phi: number, t: number) {
  const a = phi + (6.5 / R ** 1.5) * t;
  const m = R * 2.6;
  const n = Math.floor(m);
  const e = m - n;
  const ring = (z: number) =>
    0.5 +
    0.32 * Math.sin((1 + Math.floor(hash(z) * 2)) * a + hash(z + 3) * 6.28) +
    0.18 * Math.sin((3 + Math.floor(hash(z + 9) * 4)) * a + hash(z + 5) * 6.28);
  const arm = (0.5 + 0.5 * Math.sin(2 * (phi + 0.9 * t) + 5 * Math.log(R))) ** 3;
  const body = 0.75 * (ring(n) * (1 - e) + ring(n + 1) * e) + 0.75 * arm;
  const falloff = Math.min(1, (R - 2.4) * 2.2) * Math.min(1, (13.5 - R) / 5) * (2.9 / R) ** 0.7;
  const doppler = 1 + 0.5 * Math.cos(phi) * Math.min(1, 1.9 / Math.sqrt(R));
  return body * falloff * doppler * 1.6;
}

export function createBlackHole(o: BlackHoleOptions): BlackHole {
  const context = o.canvas.getContext("2d");
  if (!context) throw new Error("Canvas 2D tidak tersedia");
  const ctx = context;

  let all: Cell[] = [];
  let settled: Cell[] = [];
  let W = 0;
  let H = 0;
  let unit = 1;
  let visible = true;
  let last = 0;
  let clock = o.intro && !o.reducedMotion ? 0 : FLASH + SETTLE + 2;
  let raf = 0;

  function layout() {
    W = o.canvas.clientWidth;
    H = o.canvas.clientHeight;
    if (!W || !H) return;
    const range = document.createRange();
    range.selectNodeContents(o.nameEl);
    const nameWidth = range.getBoundingClientRect().width;
    const mobile = W <= MOBILE;
    // Desktop: black hole tidak lebih lebar dari nama dan tidak menyentuh navbar.
    const span = mobile ? Math.max(W, 520) : nameWidth * 0.9;
    unit = Math.min(span / 27, (H / 2 - NAV_HEIGHT - 28) / 5.9);

    const { cols, rows, step, aspect } = o.map;
    const cw = step * unit;
    const ch = cw * aspect;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    o.canvas.width = Math.round(W * dpr);
    o.canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.font = `500 ${cw * 1.6}px ${o.fontFamily}`;
    ctx.textBaseline = "top";

    const hits = new Map<number, [number, number][]>();
    for (const c of o.map.cells) {
      const list: [number, number][] = [];
      for (let k = 1; k < c.length; k += 2) list.push([c[k] / 100, c[k + 1] / 1000]);
      hits.set(c[0], list);
    }

    const halfName = o.nameEl.offsetHeight * (mobile ? 0.5 : 0.6);
    const depth = mobile ? 0.3 : 0.45;
    const ni = Math.ceil(W / 2 / cw);
    const nj = Math.ceil(H / 2 / ch);
    all = [];
    for (let j = -nj; j < nj; j++) {
      for (let i = -ni; i < ni; i++) {
        const px = (i + 0.5) * cw;
        const py = (j + 0.5) * ch;
        const mi = i + cols / 2;
        const mj = j + rows / 2;
        const inside = mi >= 0 && mi < cols && mj >= 0 && mj < rows;
        const list = (inside && hits.get(mj * cols + mi)) || [];
        const id = (i + 500) * 131 + (j + 500) * 977;
        const dist = Math.hypot(px, py);
        all.push({
          x: W / 2 + px - cw / 2,
          y: H / 2 + py - ch / 2,
          hits: list,
          id,
          dim: 1 - depth * Math.exp(-((py / halfName) ** 4)),
          dist,
          angle: (Math.atan2(py, px) / (2 * Math.PI) + 1.25) % 1,
          star: !list.length && dist > 2.9 * unit && hash(id) > 0.996,
        });
      }
    }
    settled = all.filter((c) => c.hits.length || c.star);
  }

  function draw(t: number) {
    ctx.clearRect(0, 0, W, H);
    const buckets: [number, number, string][][] = GOLD.map(() => []);
    const ts = t - FLASH;
    const boom = ts >= 0;
    const live = ts > SETTLE;
    const z = W / 680;
    const ringR = 2.75 * unit;
    const sweep = smooth(t);
    const ringW = 4 * z + smooth((t - 0.9) / 0.7) * ringR * 0.28;
    const reveal = 2.4 + 13 * (1 - Math.exp(-ts * 2.1));
    const front = ringR + ts * W * 0.5;
    const kick = boom ? 1.6 * Math.exp(-ts * 2.4) : 0;

    for (const c of live ? settled : all) {
      let b = 0;
      if (!boom) {
        const e = c.dist - ringR;
        if (c.angle < sweep && e > -5 * z) b = (0.25 + 0.7 * smooth(t / 1.5)) * Math.exp(-((e / ringW) ** 2));
      } else if (!live) {
        b =
          Math.exp(-(((c.dist - front) / ((16 + ts * 34) * z)) ** 2)) *
          Math.exp(-ts * 1.25) *
          (0.55 + 0.6 * hash(Math.floor(c.angle * 70)));
        if (c.dist < front && hash(c.id + 3) > 0.93) b += 0.5 * Math.exp(-ts * 1.8);
        if (c.dist >= ringR - 4) b += Math.exp(-ts * 6) * Math.exp(-(c.dist - ringR) / (ringR * 1.1));
      }
      if (boom) {
        c.hits.forEach(([R, phi], n) => {
          const l = luminance(R, phi, t) * (n ? 0.6 : 1) * (1 + kick) * (live ? 1 : smooth((reveal - R) / 1.6));
          b = 1 - (1 - Math.min(0.99, b)) * (1 - Math.min(0.97, l));
        });
        b *= 1 - (1 - c.dim) * smooth(ts);
      }
      if (b < 0.07) {
        if (c.star && Math.sin(t * 0.8 + c.id) > -0.3) {
          ctx.fillStyle = STAR;
          ctx.fillText(".", c.x, c.y);
        }
        continue;
      }
      b = Math.min(1, b);
      const g = Math.floor(t * 1.5 + hash(c.id) * 40);
      const glyph = b < 0.17 ? FAINT[g & 3] : GLYPHS[Math.floor(hash(c.id + g) * GLYPHS.length)];
      buckets[Math.min(5, Math.floor(b * 6.2))].push([c.x, c.y, glyph]);
    }
    buckets.forEach((list, i) => {
      ctx.fillStyle = GOLD[i];
      for (const [x, y, glyph] of list) ctx.fillText(glyph, x, y);
    });
    o.onReveal(smooth((ts - 0.15) / 0.8), smooth((ts - 0.7) / 0.8));
  }

  function loop(now: number) {
    raf = requestAnimationFrame(loop);
    if (!visible || !W) {
      last = now;
      return;
    }
    const dt = now - last;
    if (dt < FRAME_MS) return;
    // Jeda panjang (tab ditinggal) tidak membuat animasi melompat.
    clock += last ? Math.min(dt, 100) / 1000 : 0;
    last = now;
    draw(clock);
  }

  layout();
  draw(clock);
  if (!o.reducedMotion) raf = requestAnimationFrame(loop);

  return {
    resize() {
      layout();
      draw(clock);
    },
    setVisible(v) {
      visible = v;
    },
    destroy() {
      cancelAnimationFrame(raf);
    },
  };
}
