import { useEffect, useState } from "react";
import { navigation } from "@/data/site";

/** Navbar diberi latar hitam setelah halaman di-scroll sejauh ini (px). */
const SOLID_AFTER = 60;
/** Section dianggap sedang dilihat kalau bagian atasnya melewati 45% tinggi layar. */
const ACTIVE_LINE = 0.45;

function findActiveSection(): string | null {
  let active: string | null = null;
  for (const { sectionId } of navigation) {
    const section = sectionId && document.getElementById(sectionId);
    if (section && section.getBoundingClientRect().top < window.innerHeight * ACTIVE_LINE) {
      active = sectionId;
    }
  }
  return active;
}

/** Memantau posisi scroll di halaman utama. Di halaman lain tidak melakukan apa-apa. */
export function useNavbarScroll(isHome: boolean) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    if (!isHome) return;

    const update = () => {
      setIsScrolled(window.scrollY > SOLID_AFTER);
      setActiveSection(findActiveSection());
    };

    const firstUpdate = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(firstUpdate);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [isHome]);

  return { isScrolled, activeSection };
}
