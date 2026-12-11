"use client";

import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import DiscoveryCallButton from "@/components/site/DiscoveryCallButton";
import { SECTION_IDS } from "@/lib/site";

export default function Hero() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id={SECTION_IDS.hero}
        aria-labelledby="hero-heading"
        className="relative flex flex-col justify-center px-6 md:px-16 pt-36 pb-16 md:pt-48 md:pb-28 max-w-[1400px] mx-auto border-b border-white/10 overflow-hidden"
      >
        {/* Static cobalt glow: cheap, no animation, no layout cost */}
        <div
          aria-hidden="true"
          className="absolute top-[-30%] right-[-20%] w-[520px] h-[520px] md:w-[760px] md:h-[760px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(33,31,252,0.28) 0%, transparent 70%)" }}
        />

        <div className="relative z-10 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <h1
              id="hero-heading"
              className="font-playfair text-[2.5rem] leading-[1.08] sm:text-6xl md:text-7xl lg:text-[5.25rem] font-medium text-balance"
            >
              Custom AI agents,{" "}
              <span className="italic text-zinc-300">built around how your business runs.</span>
            </h1>
          </motion.div>

          <motion.p
            className="mt-8 md:mt-10 max-w-2xl text-base md:text-xl leading-relaxed text-zinc-300"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          >
            Tech Clear helps startups, small businesses and local businesses in the DMV automate the manual work that
            eats up their week, so you get your time back, spend less and make fewer mistakes.
          </motion.p>

          <motion.div
            className="mt-10 md:mt-12 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          >
            <DiscoveryCallButton />
            <Link
              href="/#how-it-works"
              className="inline-flex items-center justify-center px-2 py-4 text-[12px] md:text-[13px] font-bold tracking-[0.15em] uppercase text-white underline underline-offset-8 decoration-white/40 hover:decoration-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              See how it works
            </Link>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
