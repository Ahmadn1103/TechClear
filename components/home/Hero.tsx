"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, MotionConfig } from "framer-motion";
import { DISCOVERY_CALL_LABEL, DISCOVERY_CALL_URL, SECTION_IDS } from "@/lib/site";

// Contrast (WCAG): white on #211FFC = 7.9:1; #211FFC on white = 7.9:1;
// white/90 on #211FFC = 6.4:1. All pass AA for normal text.
export default function Hero() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id={SECTION_IDS.hero}
        aria-labelledby="hero-heading"
        className="relative overflow-hidden bg-[#211FFC] text-white"
      >
        {/* Static decoration only: faint rings, no animation, no layout cost */}
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-40 -right-40 h-[420px] w-[420px] md:h-[640px] md:w-[640px] rounded-full border border-white/10" />
          <div className="absolute -top-16 -right-16 h-[260px] w-[260px] md:h-[400px] md:w-[400px] rounded-full border border-white/10" />
          <div className="absolute -bottom-48 -left-32 h-[360px] w-[360px] md:h-[520px] md:w-[520px] rounded-full bg-white/[0.04]" />
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-16 pt-28 pb-14 md:pt-44 md:pb-24">
          <div className="max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <h1
                id="hero-heading"
                className="text-[2.5rem] leading-[1.05] sm:text-6xl md:text-7xl lg:text-[5.25rem] font-extrabold tracking-tight text-balance text-white"
              >
                Custom AI agents, built around how your business runs.
              </h1>
            </motion.div>

            <motion.p
              className="mt-6 md:mt-9 max-w-2xl text-base md:text-xl leading-relaxed text-white/90"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
            >
              Tech Clear helps startups, small businesses and local businesses in the DMV automate the manual work that
              eats up their week, so you get your time back, spend less and make fewer mistakes.
            </motion.p>

            <motion.div
              className="mt-8 md:mt-12 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
            >
              {/* Own anchor (DiscoveryCallButton is cobalt, invisible on cobalt). Same URL, label, new-tab behavior. */}
              <a
                href={DISCOVERY_CALL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-between sm:justify-start gap-3 px-7 py-4 md:px-10 md:py-5 bg-white text-[#211FFC] hover:bg-[#E8E8FF] font-bold text-[12px] md:text-[13px] tracking-[0.15em] uppercase transition-colors rounded-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {DISCOVERY_CALL_LABEL}
                <ArrowRight
                  className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform"
                  aria-hidden="true"
                />
              </a>
              <Link
                href="/#how-it-works"
                className="inline-flex items-center justify-center px-2 py-3 sm:py-4 text-[12px] md:text-[13px] font-bold tracking-[0.15em] uppercase text-white underline underline-offset-8 decoration-white/50 hover:decoration-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                See how it works
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
