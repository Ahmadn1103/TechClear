"use client";

import { motion, MotionConfig } from "framer-motion";
import DiscoveryCallButton from "@/components/site/DiscoveryCallButton";
import { SECTION_IDS } from "@/lib/site";

const EXAMPLES = [
  "Turning new leads into proposals faster",
  "Sending newsletters and follow-ups without doing them by hand",
  "Loading and organizing contacts in your CRM",
  "Keeping documents and files organized in one place",
  "Reminders and reporting that run on their own",
];

export default function WhoItsFor() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id={SECTION_IDS.whoFor}
        aria-labelledby="who-for-heading"
        className="relative scroll-mt-24 border-b border-white/10 bg-[#050505] px-6 py-16 text-white md:px-16 md:py-32"
      >
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 md:grid-cols-12 md:gap-x-10 lg:gap-x-16 xl:gap-x-24">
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
            <p className="mb-12 max-w-2xl text-lg font-light leading-relaxed text-zinc-200 md:text-xl">
              Startups, small businesses, solo entrepreneurs and local
              businesses across the DMV. If manual processes are costing you
              hours every week, we can automate them to give you that time
              back, cut costs and reduce human error.
            </p>
            <DiscoveryCallButton />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="border-t border-white/10 pt-12 md:col-span-5 md:border-l md:border-t-0 md:pl-16 md:pt-0"
          >
            <h3 className="mb-6 inline-block border-b border-white/20 pb-2 text-sm font-bold uppercase tracking-[0.2em] text-zinc-200 md:text-base">
              Example things we help with
            </h3>
            <ul className="flex flex-col gap-4">
              {EXAMPLES.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-4 border border-white/10 bg-white/[0.02] p-5"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.6em] block h-[3px] w-5 shrink-0 bg-[#211FFC]"
                  />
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
