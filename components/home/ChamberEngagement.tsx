"use client";

import { motion, MotionConfig } from "framer-motion";
import DiscoveryCallButton from "@/components/site/DiscoveryCallButton";
import { SECTION_IDS } from "@/lib/site";

// Factual block only. Results and quotes are Phase 2 (hidden until supplied).
const FACTS = [
  { label: "Format", value: "Four-lab, hands-on AI program" },
  { label: "Audience", value: "Business owners" },
  { label: "Program", value: "DC Chamber of Commerce small business program" },
];

export default function ChamberEngagement() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id={SECTION_IDS.chamber}
        aria-labelledby="chamber-heading"
        className="relative scroll-mt-24 border-b border-white/10 bg-[#020202] px-6 py-16 text-white md:px-16 md:py-32"
      >
        <div className="mx-auto max-w-[1400px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="border-l-4 border-[#211FFC] pl-6 md:pl-12"
          >
            <span className="mb-8 inline-block border border-white/30 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-zinc-200 md:text-base">
              DC Chamber engagement
            </span>
            <h2
              id="chamber-heading"
              className="mb-8 max-w-4xl font-playfair text-4xl leading-tight md:text-6xl"
            >
              Hands-on AI for{" "}
              <span className="italic text-zinc-300">
                DC Chamber of Commerce
              </span>{" "}
              business owners.
            </h2>
            <p className="mb-12 max-w-3xl text-lg font-light leading-relaxed text-zinc-200 md:text-xl">
              Tech Clear delivered a four-lab, hands-on AI program for business
              owners in the DC Chamber of Commerce&apos;s small business
              program.
            </p>

            <dl className="mb-12 grid grid-cols-1 gap-4 md:grid-cols-3">
              {FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="border border-white/15 bg-white/[0.02] px-5 py-5"
                >
                  <dt className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-300">
                    {fact.label}
                  </dt>
                  <dd className="text-lg font-light text-white">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            <DiscoveryCallButton />
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
