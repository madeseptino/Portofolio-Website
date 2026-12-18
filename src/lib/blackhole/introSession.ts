/** Mengingat apakah ledakan pembuka sudah diputar dalam sesi ini. */
const KEY = "blackhole-intro-seen";

/** Cadangan kalau sessionStorage diblokir browser: berlaku sampai halaman dimuat ulang. */
let seen = false;

export function hasSeenIntro(): boolean {
  try {
    return seen || sessionStorage.getItem(KEY) === "1";
  } catch {
    return seen;
  }
}

/** Aman dipanggil setiap frame: hanya menulis satu kali. */
export function markIntroSeen(): void {
  if (seen) return;
  seen = true;
  try {
    sessionStorage.setItem(KEY, "1");
  } catch {
    // Tidak apa-apa, variabel `seen` sudah mencatatnya.
  }
}
