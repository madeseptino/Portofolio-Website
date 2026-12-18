#!/usr/bin/env python3
"""Menghitung bentuk black hole untuk hero portofolio Septino Budi.

Setiap karakter di layar dianggap satu sinar cahaya. Skrip ini menelusuri
pembelokan sinar itu di sekitar lubang hitam Schwarzschild, lalu mencatat di
titik mana sinar menembus piringan gas. Browser tinggal memutar piringannya,
jadi perhitungan berat ini hanya dilakukan sekali di komputermu.

Pemakaian:
    pip install numpy
    python tools/generate_blackhole.py             # membuat file JSON
    python tools/generate_blackhole.py --preview   # lihat bentuknya di terminal

Satuan jarak: 1 = radius Schwarzschild (batas lubang hitam).
"""
import argparse
import json
from pathlib import Path

import numpy as np

CAMERA = 26.0        # jarak kamera
TILT = 0.13          # kemiringan piringan ke arah kamera (radian)
ROLL = 0.20          # kemiringan piringan di layar (radian)
DISK_IN = 2.5        # tepi dalam piringan
DISK_OUT = 13.5      # tepi luar piringan
HALF_W, HALF_H = 14.4, 7.2   # luas bidang yang dihitung
ASPECT = 1.6         # tinggi karakter dibanding lebarnya
MAX_HITS = 3         # satu sinar bisa menembus piringan beberapa kali
STEPS = 460

# Ukuran satu karakter. HP memakai karakter yang relatif lebih besar.
VARIANTS = {"desktop": 0.18, "mobile": 0.27}


def trace(step):
    """Menelusuri semua sinar. Hasil: cols, rows, hits[ray] = [(R, phi), ...]."""
    cols = 2 * round(HALF_W / step)
    rows = 2 * round(HALF_H / (step * ASPECT))
    a = (np.arange(cols) - cols / 2 + 0.5) * step
    b = -(np.arange(rows) - rows / 2 + 0.5) * step * ASPECT
    a, b = (m.ravel() for m in np.meshgrid(a, b))

    u = a * np.cos(ROLL) - b * np.sin(ROLL)
    v = a * np.sin(ROLL) + b * np.cos(ROLL)
    c, s = np.cos(TILT), np.sin(TILT)
    pos = np.stack([u, CAMERA * s + v * c, CAMERA * c - v * s], axis=1)
    vel = np.tile([0.0, -s, -c], (len(u), 1))
    h2 = (np.cross(pos, vel) ** 2).sum(axis=1)   # momentum sudut, nilainya tetap

    hits = [[] for _ in range(len(u))]
    alive = np.arange(len(u))
    for n in range(STEPS):
        r = np.linalg.norm(pos[alive], axis=1)
        keep = (r > 1.02) & ~((n > 20) & (r > CAMERA + 3))
        alive, r = alive[keep], r[keep]
        if not len(alive):
            break
        dt = np.clip((r - 0.8) * 0.12, 0.04, 0.5)[:, None]
        p0 = pos[alive]
        # Persamaan lintasan cahaya di sekitar lubang hitam Schwarzschild.
        vel[alive] += -1.5 * (h2[alive] / r**5)[:, None] * p0 * dt
        p1 = p0 + vel[alive] * dt
        pos[alive] = p1
        for k in np.nonzero(p0[:, 1] * p1[:, 1] < 0)[0]:
            m = p0[k, 1] / (p0[k, 1] - p1[k, 1])
            x, _, z = p0[k] + (p1[k] - p0[k]) * m
            radius = float(np.hypot(x, z))
            ray = hits[alive[k]]
            if DISK_IN < radius < DISK_OUT and len(ray) < MAX_HITS:
                ray.append((radius, float(np.arctan2(z, x))))
    return cols, rows, hits


def remove_strays(cols, rows, hits):
    """Membuang karakter yang berdiri sendiri supaya tepinya bersih."""
    full = np.array([bool(h) for h in hits]).reshape(rows, cols).astype(int)
    pad = np.pad(full, 1)
    near = sum(pad[1 + dy:rows + 1 + dy, 1 + dx:cols + 1 + dx]
               for dy in (-1, 0, 1) for dx in (-1, 0, 1)).ravel()
    return [h if near[i] >= 5 else [] for i, h in enumerate(hits)]


def build(step):
    cols, rows, hits = trace(step)
    hits = remove_strays(cols, rows, hits)
    # Format sel: [indeks, R*100, phi*1000, R*100, phi*1000, ...]
    cells = [[i] + [round(q) for R, phi in h for q in (R * 100, phi * 1000)]
             for i, h in enumerate(hits) if h]
    return {"cols": cols, "rows": rows, "step": step, "aspect": ASPECT, "cells": cells}


def preview(data):
    ramp = ".:-=+*SEPTINO#%@"
    grid = [[" "] * data["cols"] for _ in range(data["rows"])]
    for i, R, phi, *_ in data["cells"]:
        R, phi = R / 100, phi / 1000
        light = (2.9 / R) ** 0.7 * min(1, (DISK_OUT - R) / 5) * (1 + 0.5 * np.cos(phi))
        grid[i // data["cols"]][i % data["cols"]] = ramp[int(min(0.99, light / 1.3) * len(ramp))]
    print("\n".join("".join(row).rstrip() for row in grid))


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--out", type=Path, default=Path(__file__).resolve().parents[1] / "public" / "blackhole")
    ap.add_argument("--preview", action="store_true", help="tampilkan di terminal tanpa menyimpan")
    args = ap.parse_args()
    if args.preview:
        return preview(build(VARIANTS["mobile"]))
    args.out.mkdir(parents=True, exist_ok=True)
    for name, step in VARIANTS.items():
        data = build(step)
        path = args.out / f"{name}.json"
        path.write_text(json.dumps(data, separators=(",", ":")))
        print(f"{path}  {len(data['cells'])} karakter, {path.stat().st_size / 1024:.0f} KB")


if __name__ == "__main__":
    main()
