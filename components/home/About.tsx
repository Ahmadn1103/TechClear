"use client";

import Image from "next/image";
import { motion, MotionConfig } from "framer-motion";
import DiscoveryCallButton from "@/components/site/DiscoveryCallButton";
import { SECTION_IDS } from "@/lib/site";

// Photo: 1200x1500 crop of Abdullah's headshot. Set to null to fall back to
// the monogram placeholder.
const FOUNDER = {
  name: "Abdullah Rafiq",
  initials: "AR",
  photoSrc: "/assets/team/abdullah-rafiq.jpg" as string | null,
  photoAlt: "Portrait of Abdullah Rafiq, founder of Tech Clear",
  bio: "Abdullah builds AI solutions for business owners at Tech Clear. He brings 10+ years as an Agile coach and Scrum Master, and holds SAFe 6.0 Scrum Master and PMP certifications.",
};

export default function About() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id={SECTION_IDS.about}
        aria-labelledby="about-heading"
        className="relative scroll-mt-24 border-b border-white/10 bg-[#050505] px-6 py-16 text-white md:px-16 md:py-32"
      >
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-12 md:grid-cols-12 md:gap-x-10 lg:gap-x-16 xl:gap-x-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="md:col-span-5"
          >
            <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden border border-white/15 bg-[#0a0a0a]">
              {FOUNDER.photoSrc ? (
                <Image
                  src={FOUNDER.photoSrc}
                  alt={FOUNDER.photoAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover object-top"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="flex h-full w-full items-center justify-center bg-gradient-to-b from-[#211FFC]/30 to-transparent"
                >
                  <span className="font-playfair text-8xl italic text-white md:text-9xl">
                    {FOUNDER.initials}
                  </span>
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-1 bg-[#211FFC]"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:col-span-7"
          >
            <span className="mb-8 inline-block border border-white/30 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-zinc-200 md:text-base">
              About
            </span>
            <h2
              id="about-heading"
              className="mb-8 font-playfair text-4xl leading-tight md:text-6xl"
            >
              Meet <span className="italic text-zinc-300">{FOUNDER.name}</span>,
              founder of Tech Clear.
            </h2>
            <p className="mb-12 max-w-2xl text-lg font-light leading-relaxed text-zinc-200 md:text-xl">
              {FOUNDER.bio}
            </p>
            <DiscoveryCallButton />
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
