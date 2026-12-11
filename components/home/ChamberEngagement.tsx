"use client";

import { motion, MotionConfig } from "framer-motion";
import DiscoveryCallButton from "@/components/site/DiscoveryCallButton";
import { SECTION_IDS } from "@/lib/site";

// Name in text only: no logo, results or quotes (Chamber gave permission to be named).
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
              Proven with{" "}
              <span className="italic text-zinc-300">local business owners</span>.
            </h2>
            <p className="mb-12 max-w-3xl text-lg font-light leading-relaxed text-zinc-200 md:text-xl">
              Tech Clear delivered a four-lab, hands-on AI program for business
              owners in the DC Chamber of Commerce&apos;s Small Business
              Accelerator Program. Owners built AI tools for their own
              businesses, step by step, with live support. The Chamber has given
              permission to be named.
            </p>

            <DiscoveryCallButton />
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
