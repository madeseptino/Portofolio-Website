/** Tanda tambah yang berputar menjadi silang saat isinya terbuka. */
export function PlusIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`relative size-5 flex-none transition-transform duration-450 ease-move ${isOpen ? "rotate-45" : ""}`}
    >
      <span className="absolute inset-x-0 top-[9px] h-0.5 bg-current" />
      <span className="absolute inset-y-0 left-[9px] w-0.5 bg-current" />
    </span>
  );
}
