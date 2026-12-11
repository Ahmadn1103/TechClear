"use client";

import { motion, MotionConfig } from "framer-motion";
import DiscoveryCallButton from "@/components/site/DiscoveryCallButton";
import { SECTION_IDS } from "@/lib/site";

const AUDIENCES = [
  "Startups",
  "Small businesses",
  "Solo entrepreneurs",
  "Local businesses in the DMV",
];

const OUTCOMES = ["Give time back", "Cut costs", "Reduce human error"];

export default function WhoItsFor() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id={SECTION_IDS.whoFor}
        aria-labelledby="who-for-heading"
        className="relative scroll-mt-24 border-b border-white/10 bg-[#050505] px-6 py-16 text-white md:px-16 md:py-32"
      >
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 md:grid-cols-12 md:gap-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="md:col-span-7"
          >
            <span className="mb-8 inline-block border border-white/30 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-zinc-200 md:text-base">
              Who it is for
            </span>
            <h2
              id="who-for-heading"
              className="mb-8 font-playfair text-4xl leading-tight md:text-6xl"
            >
              Built for businesses that are{" "}
              <span className="italic text-zinc-300">stretched thin</span>.
            </h2>
            <p className="mb-10 max-w-2xl text-lg font-light leading-relaxed text-zinc-200 md:text-xl">
              Any business losing hours each week to manual processes that could
              be automated to give time back, cut costs and reduce human error.
            </p>
            <ul
              aria-label="What automation gives you"
              className="mb-12 flex flex-wrap gap-3"
            >
              {OUTCOMES.map((item) => (
                <li
                  key={item}
                  className="border border-white/20 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.15em] text-white"
                >
                  {item}
                </li>
              ))}
            </ul>
            <DiscoveryCallButton />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="border-t border-white/10 pt-12 md:col-span-5 md:border-l md:border-t-0 md:pl-16 md:pt-0"
          >
            <h3 className="mb-6 border-b border-white/20 pb-2 text-sm font-bold uppercase tracking-[0.2em] text-zinc-200 md:text-base inline-block">
              Built for
            </h3>
            <ul className="flex flex-col gap-4">
              {AUDIENCES.map((item, i) => (
                <li
                  key={item}
                  className="flex items-center gap-5 border border-white/10 bg-white/[0.02] p-5 md:p-6"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#211FFC] font-playfair text-lg italic text-white"
                  >
                    0{i + 1}
                  </span>
                  <span className="text-lg font-light text-zinc-100 md:text-xl">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
