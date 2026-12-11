"use client";

import { motion, MotionConfig } from "framer-motion";
import { SECTION_IDS } from "@/lib/site";

// Labels are exact per spec section 2. The big numeral is decorative
// (aria-hidden) because each label already begins with its figure.
// Contrast: cobalt #211FFC on white = 7.9:1; ink #0B1030 on white = 18:1.
const PROOF = [
  { figure: "10", label: "10 DC Chamber of Commerce businesses" },
  { figure: "250", label: "250 students trained" },
  { figure: "83%", label: "83% success rate." },
] as const;

export default function ProofStrip() {
  return (
    <MotionConfig reducedMotion="user">
      <section id={SECTION_IDS.proof} aria-label="Proof" className="bg-white border-b border-[#211FFC]/15">
        <ul className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-3 md:divide-x divide-y md:divide-y-0 divide-[#211FFC]/15">
          {PROOF.map((item, i) => (
            <motion.li
              key={item.label}
              className="px-6 md:px-16 py-7 md:py-12 flex flex-row md:flex-col items-center md:items-start gap-5 md:gap-3"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
            >
              <span
                aria-hidden="true"
                className="shrink-0 min-w-[5.5rem] md:min-w-0 text-5xl md:text-7xl font-extrabold tracking-tight leading-none text-[#211FFC]"
              >
                {item.figure}
              </span>
              <span className="text-base md:text-lg font-semibold leading-snug text-[#0B1030]">{item.label}</span>
            </motion.li>
          ))}
        </ul>
      </section>
    </MotionConfig>
  );
}
