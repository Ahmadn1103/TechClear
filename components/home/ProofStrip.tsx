"use client";

import { motion, MotionConfig } from "framer-motion";
import { SECTION_IDS } from "@/lib/site";

// Labels are exact per spec section 2. The big numeral is decorative
// (aria-hidden) because each label already begins with its figure.
const PROOF = [
  { figure: "10", label: "10 DC Chamber of Commerce businesses" },
  { figure: "250", label: "250 students trained" },
  { figure: "83%", label: "83% success rate." },
] as const;

export default function ProofStrip() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id={SECTION_IDS.proof}
        aria-label="Proof"
        className="bg-[#050505] border-b border-white/10"
      >
        <ul className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-3 md:divide-x divide-y md:divide-y-0 divide-white/10">
          {PROOF.map((item, i) => (
            <motion.li
              key={item.label}
              className="px-6 md:px-16 py-10 md:py-14 flex flex-col gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
            >
              <span aria-hidden="true" className="block h-[3px] w-10 bg-[#211FFC]" />
              <span aria-hidden="true" className="font-playfair italic text-6xl md:text-7xl leading-none text-white">
                {item.figure}
              </span>
              <span className="text-[12px] md:text-[13px] font-semibold tracking-[0.15em] uppercase text-zinc-300">
                {item.label}
              </span>
            </motion.li>
          ))}
        </ul>
      </section>
    </MotionConfig>
  );
}
