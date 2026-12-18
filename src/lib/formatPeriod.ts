/** Rentang waktu pengalaman, misalnya "Sep 2024 – Dec 2024" atau "Sep 2026 – now". */
export function formatPeriod(start: string, end: string | null): string {
  return `${start} – ${end ?? "now"}`;
}
