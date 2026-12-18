/** false kalau isi di src/data/site.ts masih kosong atau masih "TODO". */
export function isFilled(value: string): boolean {
  return value !== "" && value !== "TODO";
}
