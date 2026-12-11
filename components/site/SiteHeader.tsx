"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, MotionConfig, useScroll, useSpring } from "framer-motion";
import { NAV_LINKS } from "@/lib/site";
import DiscoveryCallButton from "@/components/site/DiscoveryCallButton";

const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

// The header is a dark-ink glass bar at all times, so it reads as its own
// surface over the cobalt hero instead of melting into it.
// Contrast: white on #0B1030 = 18:1; zinc-300 on #0B1030 = 12:1.
export default function SiteHeader() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string | null>(null);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the homepage section being read: the last nav section whose top
  // has passed 40% of the viewport. It stays lit through sections that are not
  // in the nav (it never blinks off between sections), and clears only above
  // the first one. Positions are read in one rAF per scroll, without layout writes.
  useEffect(() => {
    if (pathname !== "/") return;
    const anchors = NAV_LINKS.filter((l) => l.href.startsWith("/#"));
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let current: string | null = null;
      for (const { href } of anchors) {
        const el = document.getElementById(href.slice(2));
        if (el && el.getBoundingClientRect().top <= line) current = href;
      }
      // At the very bottom, the last section (Contact) may be too short to
      // reach the line: light it anyway.
      const doc = document.documentElement;
      if (window.scrollY + window.innerHeight >= doc.scrollHeight - 4) {
        current = anchors[anchors.length - 1]?.href ?? current;
      }
      setActiveHref(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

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
    const mq = window.matchMedia("(min-width: 1280px)");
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

  const currentHref = pathname === "/" ? activeHref : pathname;
  const indicatorHref = hoveredHref ?? currentHref;
  const solid = isScrolled || menuOpen;

  return (
    <MotionConfig reducedMotion="user">
      <header className="fixed top-0 w-full z-50 flex flex-col items-center pointer-events-none">
        <motion.nav
          aria-label="Main navigation"
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          // Only colour and shadow change on scroll (no layout properties), so the
          // transition never triggers reflow. Backdrop blur is desktop only:
          // phones get a near-solid bar, which is far cheaper to composite.
          className={`relative pointer-events-auto mt-3 md:mt-4 flex justify-between items-center w-[calc(100%-1.5rem)] md:w-[calc(100%-3rem)] max-w-[1320px] rounded-2xl border border-white/10 pl-4 pr-2 md:pl-6 py-2 md:py-2.5 md:backdrop-blur-xl transition-[background-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            solid
              ? "bg-[#0B1030]/95 md:bg-[#0B1030]/88 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_18px_40px_-12px_rgba(5,6,40,0.55)]"
              : "bg-[#0B1030]/90 md:bg-[#0B1030]/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
          }`}
        >
          <Link
            href="/"
            aria-label="Tech Clear home"
            className={`flex items-center rounded-md ${FOCUS}`}
            onClick={() => setMenuOpen(false)}
          >
            <Image
              src="/assets/branding/logo-white.png"
              alt="Tech Clear"
              width={394}
              height={213}
              sizes="80px"
              className="h-8 md:h-9 w-auto"
              priority
            />
          </Link>

          {/* Desktop links, with a pill that slides to the hovered or current item */}
          <ul
            className="hidden xl:flex items-center gap-0.5 text-[13px] font-medium text-zinc-300"
            onMouseLeave={() => setHoveredHref(null)}
          >
            {NAV_LINKS.map(({ label, href }) => {
              const isCurrent = href === currentHref;
              const showPill = href === indicatorHref;
              return (
                <li key={href} className="relative">
                  {showPill && (
                    <motion.span
                      layoutId="nav-pill"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-lg bg-white/10 ring-1 ring-white/10"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <Link
                    href={href}
                    aria-current={isCurrent ? (href.startsWith("/#") ? "location" : "page") : undefined}
                    onMouseEnter={() => setHoveredHref(href)}
                    onFocus={() => setHoveredHref(href)}
                    onBlur={() => setHoveredHref(null)}
                    className={`relative block whitespace-nowrap rounded-lg px-3 2xl:px-4 py-2 transition-colors duration-200 hover:text-white ${
                      isCurrent ? "text-white" : ""
                    } ${FOCUS}`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <DiscoveryCallButton
              variant="light"
              label="Book a free call"
              className="max-[379px]:hidden! rounded-xl! py-2.5! px-4! md:py-2.5! md:px-5! text-[11px]! whitespace-nowrap"
            />
            {/* Hamburger */}
            <button
              ref={menuButtonRef}
              type="button"
              className={`xl:hidden flex flex-col justify-center gap-[5px] p-3 rounded-xl hover:bg-white/10 transition-colors ${FOCUS}`}
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <span
                aria-hidden="true"
                className={`block w-5 h-0.5 bg-white transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] origin-center ${menuOpen ? "rotate-45 translate-y-[7px]" : ""}`}
              />
              <span
                aria-hidden="true"
                className={`block w-5 h-0.5 bg-white transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${menuOpen ? "opacity-0 scale-x-0" : ""}`}
              />
              <span
                aria-hidden="true"
                className={`block w-5 h-0.5 bg-white transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] origin-center ${menuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`}
              />
            </button>
          </div>

          {/* Scroll progress, clipped to the bar's rounded bottom edge */}
          <span aria-hidden="true" className="pointer-events-none absolute inset-x-4 bottom-0 h-px overflow-hidden">
            <motion.span
              className="block h-full origin-left bg-gradient-to-r from-[#211FFC] via-[#8F8EFF] to-white"
              style={{ scaleX: progress }}
            />
          </span>
        </motion.nav>

        {/* Mobile dropdown menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto xl:hidden origin-top w-[calc(100%-1.5rem)] max-w-[1320px] mt-2 bg-[#0B1030] border border-white/10 rounded-2xl shadow-[0_24px_48px_-12px_rgba(5,6,40,0.6)] overflow-hidden"
            >
              <ul className="flex flex-col p-4 gap-1">
                {NAV_LINKS.map(({ label, href }, i) => (
                  <motion.li
                    key={href}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i, duration: 0.25 }}
                  >
                    <Link
                      href={href}
                      ref={i === 0 ? firstLinkRef : undefined}
                      aria-current={href === currentHref ? (href.startsWith("/#") ? "location" : "page") : undefined}
                      onClick={() => setMenuOpen(false)}
                      className={`block rounded-xl px-4 py-3.5 text-base font-medium hover:bg-white/10 hover:text-white transition-colors ${
                        href === currentHref ? "bg-white/10 text-white" : "text-zinc-200"
                      } ${FOCUS}`}
                    >
                      {label}
                    </Link>
                  </motion.li>
                ))}
                <li className="mt-3">
                  <DiscoveryCallButton variant="light" label="Book a free call" className="w-full rounded-xl!" />
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </MotionConfig>
  );
}
