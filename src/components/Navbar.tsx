"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { contactLink, navigation, type NavItem } from "@/data/site";
import { useNavbarScroll } from "./useNavbarScroll";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { isScrolled, activeSection } = useNavbarScroll(isHome);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenu = () => setIsMenuOpen(false);

  // Link tidak menggulir ulang kalau alamatnya tidak berubah. Jadi di halaman utama
  // kita gulir sendiri: ke section yang dipilih, atau ke paling atas untuk logo.
  const handleHomeLink = (sectionId?: string) => {
    closeMenu();
    if (!isHome) return;
    if (sectionId) document.getElementById(sectionId)?.scrollIntoView();
    else window.scrollTo({ top: 0 });
  };

  // Selama menu HP terbuka: tutup dengan Escape, tombol kembali, atau saat layar melebar.
  useEffect(() => {
    if (!isMenuOpen) return;

    const close = () => setIsMenuOpen(false);
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      menuButtonRef.current?.focus();
    };
    const desktop = window.matchMedia("(min-width: 701px)");

    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("popstate", close);
    desktop.addEventListener("change", close);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("popstate", close);
      desktop.removeEventListener("change", close);
    };
  }, [isMenuOpen]);

  const isActive = (item: NavItem) =>
    item.sectionId ? isHome && item.sectionId === activeSection : item.href === pathname;

  const hasBackground = !isHome || isScrolled || isMenuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-20 border-b transition-colors duration-300 ${
        hasBackground ? "border-line bg-bg" : "border-transparent"
      }`}
    >
      <div className="flex h-[72px] items-center justify-between px-[max(16px,4vw)]">
        {/* Logo asli menyusul. */}
        <Link
          href="/"
          onClick={() => handleHomeLink()}
          className="flex min-h-11 items-center text-xl font-semibold tracking-[-0.03em]"
        >
          Logo
        </Link>

        {/* Di DOM sebelum menu supaya urutan Tab-nya: tombol, isi menu, Get in touch. */}
        <button
          ref={menuButtonRef}
          type="button"
          aria-label="Menu"
          aria-expanded={isMenuOpen}
          aria-controls="main-menu"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="order-last ml-2 flex size-11 flex-col items-center justify-center gap-[5px] desktop:hidden"
        >
          <span
            className={`h-0.5 w-6 bg-ink transition-transform duration-250 ${
              isMenuOpen ? "translate-y-[3.5px] rotate-45" : ""
            }`}
          />
          <span
            className={`h-0.5 w-6 bg-ink transition-transform duration-250 ${
              isMenuOpen ? "-translate-y-[3.5px] -rotate-45" : ""
            }`}
          />
        </button>

        <nav
          id="main-menu"
          aria-label="Main"
          className={`flex max-desktop:absolute max-desktop:inset-x-0 max-desktop:top-[72px] max-desktop:flex-col max-desktop:border-b max-desktop:border-line max-desktop:bg-bg max-desktop:px-[max(16px,4vw)] max-desktop:pt-2 max-desktop:pb-5 max-desktop:transition-[opacity,visibility] max-desktop:duration-200 desktop:gap-2 ${
            isMenuOpen ? "" : "max-desktop:invisible max-desktop:opacity-0"
          }`}
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => (item.sectionId ? handleHomeLink(item.sectionId) : closeMenu())}
              aria-current={isActive(item) ? (item.sectionId ? "location" : "page") : undefined}
              className="group py-3 text-[28px] font-medium tracking-[-0.02em] text-dim transition-colors hover:text-ink aria-[current]:text-ink desktop:px-3.5 desktop:py-2.5 desktop:text-base desktop:font-normal desktop:tracking-normal"
            >
              {item.label}
              <span className="mt-0.5 hidden h-0.5 bg-gold desktop:block desktop:opacity-0 desktop:group-aria-[current]:opacity-100" />
            </Link>
          ))}
        </nav>

        <Link
          href={contactLink.href}
          onClick={closeMenu}
          className="inline-flex min-h-11 items-center rounded-full border border-ink px-5 font-medium transition-colors hover:bg-ink hover:text-bg max-desktop:ml-auto"
        >
          {contactLink.label}
        </Link>
      </div>
    </header>
  );
}
