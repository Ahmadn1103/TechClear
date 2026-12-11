"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/lib/site";
import DiscoveryCallButton from "@/components/site/DiscoveryCallButton";

const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export default function SiteHeader() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = useCallback((returnFocus: boolean) => {
    setMenuOpen(false);
    if (returnFocus) menuButtonRef.current?.focus();
  }, []);

  // Escape closes the menu; moving to the desktop breakpoint closes it too.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu(true);
    };
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onChange);
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onChange);
    };
  }, [menuOpen, closeMenu]);

  // Move focus into the menu when it opens.
  useEffect(() => {
    if (menuOpen) firstLinkRef.current?.focus();
  }, [menuOpen]);

  const solid = isScrolled || menuOpen;

  return (
    <header className="fixed top-0 w-full z-50 flex flex-col items-center pointer-events-none">
      <nav
        aria-label="Main navigation"
        className={`pointer-events-auto transition-all duration-500 ease-in-out flex justify-between items-center mt-4 w-[calc(100%-2rem)] max-w-[1400px] px-5 md:px-8 py-2 md:py-3 rounded-2xl border ${
          solid
            ? "bg-[#050505]/90 backdrop-blur-xl border-white/10 shadow-2xl"
            : "bg-transparent backdrop-blur-none border-transparent shadow-none"
        }`}
      >
        <Link
          href="/"
          aria-label="Tech Clear home"
          className={`flex items-center ${FOCUS}`}
          onClick={() => setMenuOpen(false)}
        >
          <div className="relative w-12 h-12 md:w-14 md:h-14 overflow-hidden">
            <Image
              src="/assets/branding/1.png"
              alt="Tech Clear"
              fill
              sizes="56px"
              className="object-cover object-center scale-[1.15]"
              priority
              loading="eager"
            />
          </div>
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-1 text-[11px] font-semibold tracking-[0.15em] uppercase text-zinc-200">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={href === pathname ? "page" : undefined}
                className={`block px-4 py-2 hover:bg-white hover:text-black transition-colors duration-200 ${FOCUS}`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <DiscoveryCallButton
            label="Book a free call"
            className="hidden md:inline-flex py-3! px-6! md:py-3! md:px-6! text-[11px]!"
          />
          {/* Hamburger */}
          <button
            ref={menuButtonRef}
            type="button"
            className={`md:hidden flex flex-col justify-center gap-[5px] p-3 -mr-2 ${FOCUS}`}
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <span
              aria-hidden="true"
              className={`block w-6 h-0.5 bg-white transition-all duration-300 origin-center ${menuOpen ? "rotate-45 translate-y-[7px]" : ""}`}
            />
            <span
              aria-hidden="true"
              className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "opacity-0 scale-x-0" : ""}`}
            />
            <span
              aria-hidden="true"
              className={`block w-6 h-0.5 bg-white transition-all duration-300 origin-center ${menuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="pointer-events-auto md:hidden w-[calc(100%-2rem)] max-w-[1400px] mt-2 bg-[#050505]/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
        >
          <ul className="flex flex-col p-6 gap-1">
            {NAV_LINKS.map(({ label, href }, i) => (
              <li key={href} className="border-b border-white/5">
                <Link
                  href={href}
                  ref={i === 0 ? firstLinkRef : undefined}
                  aria-current={href === pathname ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={`block text-[13px] font-semibold tracking-[0.15em] uppercase text-zinc-200 hover:text-white transition-colors py-4 ${FOCUS}`}
                >
                  {label}
                </Link>
              </li>
            ))}
            <li className="mt-4">
              <DiscoveryCallButton label="Book a free call" className="w-full" />
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
