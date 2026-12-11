import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft } from "lucide-react";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import BootcampInterestForm from "@/components/forms/BootcampInterestForm";
import DataStream from "@/components/bootcamp/DataStream";
import Reveal from "@/components/bootcamp/Reveal";
import Vsl from "@/components/bootcamp/Vsl";

const TITLE = "PM + AI Flagship Program | 8-Week SAFe Scrum Master 6.0 Bootcamp | Tech Clear";
const DESCRIPTION =
  "An intensive 8-week, fully virtual program that combines SAFe Scrum Master 6.0 (SSM) certification with hands-on AI integration. Tell Tech Clear you are interested and we will follow up.";
const CANONICAL = "https://techclear.org/bootcamp";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: CANONICAL },
  openGraph: {
    type: "website",
    url: CANONICAL,
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Tech Clear",
  },
};

const PROGRAM_CARDS = [
  {
    title: "8-Week Curriculum",
    desc: "A rigorous, phased approach covering both agile methodologies and AI.",
  },
  {
    title: "SAFe SSM 6.0",
    desc: "Gain the globally recognized SAFe Scrum Master certification.",
  },
  {
    title: "Flexible Delivery",
    desc: "Delivered fully virtually, so you can learn from anywhere, with one-on-one coaching support.",
  },
  {
    title: "Career Growth",
    desc: "Position yourself at the forefront of the AI-driven tech economy.",
  },
];

const PHASES = [
  "PM Essentials and Agile Fundamentals",
  "SAFe 6.0 Deep Dive",
  "AI Integration and Applied Execution",
  "SSM Exam Prep and Capstone",
];

const MORE_WAYS = [
  {
    title: "Certifications",
    desc: "SAFe Scrum Master 6.0 and industry-recognized credentials.",
  },
  {
    title: "Workshops and Events",
    desc: "Immersive learning experiences designed for immediate application.",
  },
  {
    title: "One-on-One Coaching",
    desc: "Personalized guidance from seasoned enterprise IT leaders.",
  },
];

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export default function BootcampPage() {
  return (
    <div className="no-custom-cursor min-h-screen bg-black text-white">
      <SiteHeader />

      <main id="main-content">
        {/* Hero */}
        <section
          aria-labelledby="bootcamp-heading"
          className="relative overflow-hidden border-b border-white/10 px-6 pb-20 pt-32 md:px-16 md:pb-32 md:pt-44"
        >
          <DataStream />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 -top-40 z-0 h-[480px] w-[480px] rounded-full bg-[#211FFC]/25 blur-3xl"
          />

          <div className="relative z-10 mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-12 md:grid-cols-12 md:gap-20">
            <div className="md:col-span-7">
              <Link
                href="/"
                className={`mb-10 inline-flex items-center gap-2 text-sm font-medium text-zinc-300 underline-offset-4 transition-colors hover:text-white hover:underline ${focusRing}`}
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to home
              </Link>

              <p className="mb-8 inline-block border border-[#9d9cff]/60 px-5 py-2 text-sm font-bold uppercase tracking-[0.2em] text-[#c4c3ff] md:text-base">
                Flagship Program
              </p>

              <h1 className="font-playfair mb-8 text-5xl leading-[1.05] text-balance md:text-7xl">
                PM + AI <span className="italic">Flagship Program.</span>
              </h1>

              <p className="mb-10 max-w-2xl text-xl font-light leading-relaxed text-zinc-200 md:text-2xl">
                An intensive 8-week program that combines SAFe Scrum Master 6.0 (SSM) certification
                with hands-on AI integration.
              </p>

              <ul
                aria-label="Program status"
                className="mb-12 grid grid-cols-1 gap-3 sm:grid-cols-2"
              >
                {[
                  { label: "Delivery", value: "Fully virtual" },
                  { label: "Certification", value: "SAFe SSM 6.0" },
                ].map((item) => (
                  <li key={item.label} className="border border-white/20 px-5 py-4">
                    <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-400">
                      {item.label}
                    </p>
                    <p className="text-lg font-light text-white">{item.value}</p>
                  </li>
                ))}
              </ul>

              <a
                href="#interest"
                className={`inline-flex items-center gap-3 bg-[#211FFC] px-8 py-4 text-sm font-bold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#3a38ff] ${focusRing}`}
              >
                Register your interest
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="md:col-span-5">
              <div className="group relative aspect-square w-full overflow-hidden border border-white/10">
                <Image
                  src="/assets/images/bootcamp.png"
                  alt="A small group of professionals gathered around an interactive display table, discussing dashboards on a large wall screen in a modern office"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover motion-safe:transition-transform motion-safe:duration-1000 motion-safe:group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#211FFC]/30 via-transparent to-transparent"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Video overview */}
        <section
          aria-labelledby="vsl-heading"
          className="border-b border-white/10 px-6 py-16 md:px-16 md:py-24"
        >
          <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-20">
            <Reveal className="md:col-span-6 md:col-start-2">
              <p className="mb-6 text-sm font-bold uppercase tracking-[0.2em] text-[#c4c3ff]">
                Program overview
              </p>
              <h2
                id="vsl-heading"
                className="font-playfair mb-6 text-3xl leading-tight text-balance md:text-5xl"
              >
                Watch the <span className="italic">overview</span>
              </h2>
              <p className="max-w-xl text-lg font-light leading-relaxed text-zinc-200">
                A short video introduction to the PM + AI Flagship Program from Tech Clear.
              </p>
            </Reveal>
            <div className="md:col-span-4">
              <Vsl />
            </div>
          </div>
        </section>

        {/* Program cards */}
        <section
          aria-labelledby="program-heading"
          className="border-b border-white/10 bg-[#050505] px-6 py-20 md:px-16 md:py-32"
        >
          <div className="mx-auto max-w-[1400px]">
            <Reveal className="mb-12 md:mb-16">
              <p className="mb-6 text-sm font-bold uppercase tracking-[0.2em] text-[#c4c3ff]">
                What is inside
              </p>
              <h2
                id="program-heading"
                className="font-playfair max-w-3xl text-3xl leading-tight text-balance md:text-5xl"
              >
                Built to take you from <span className="italic">practitioner</span> to leader.
              </h2>
            </Reveal>

            <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PROGRAM_CARDS.map((item, i) => (
                <li key={item.title} className="flex">
                  <Reveal delay={i * 0.08} className="flex w-full">
                    <article className="w-full border border-white/15 bg-[#0a0a0a] p-8 transition-colors duration-300 hover:border-[#9d9cff]/70 md:p-10">
                      <div
                        aria-hidden="true"
                        className="mb-6 h-1 w-10 bg-[#211FFC]"
                      />
                      <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.15em] text-white">
                        {item.title}
                      </h3>
                      <p className="text-lg font-light leading-relaxed text-zinc-200">
                        {item.desc}
                      </p>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Four phases */}
        <section
          aria-labelledby="phases-heading"
          className="border-b border-white/10 px-6 py-20 md:px-16 md:py-32"
        >
          <div className="mx-auto max-w-[1400px]">
            <Reveal className="mb-12 md:mb-16">
              <p className="mb-6 text-sm font-bold uppercase tracking-[0.2em] text-[#c4c3ff]">
                The path
              </p>
              <h2
                id="phases-heading"
                className="font-playfair max-w-3xl text-3xl leading-tight text-balance md:text-5xl"
              >
                Four <span className="italic">phases</span>
              </h2>
            </Reveal>

            <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PHASES.map((title, i) => (
                <li key={title} className="flex">
                  <Reveal delay={i * 0.08} className="flex w-full">
                    <div className="w-full border border-white/15 bg-gradient-to-b from-white/5 to-transparent p-8 md:p-10">
                      <p className="font-playfair mb-6 text-5xl italic leading-none text-[#c4c3ff]">
                        <span className="sr-only">Phase </span>
                        {String(i + 1).padStart(2, "0")}
                      </p>
                      <div aria-hidden="true" className="mb-6 h-1 w-10 bg-[#211FFC]" />
                      <h3 className="text-lg font-light leading-snug text-white">{title}</h3>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* More ways to learn */}
        <section
          aria-labelledby="more-ways-heading"
          className="border-b border-white/10 px-6 py-20 md:px-16 md:py-32"
        >
          <div className="mx-auto max-w-[1400px]">
            <Reveal className="mb-12 md:mb-16">
              <p className="mb-6 text-sm font-bold uppercase tracking-[0.2em] text-[#c4c3ff]">
                Beyond the program
              </p>
              <h2
                id="more-ways-heading"
                className="font-playfair max-w-3xl text-3xl leading-tight text-balance md:text-5xl"
              >
                More ways to learn with <span className="italic">Tech Clear</span>
              </h2>
            </Reveal>

            <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {MORE_WAYS.map((item, i) => (
                <li key={item.title} className="flex">
                  <Reveal delay={i * 0.1} className="flex w-full">
                    <article className="w-full border border-white/15 bg-gradient-to-b from-white/5 to-transparent p-8 transition-colors duration-300 hover:border-[#9d9cff]/70">
                      <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.15em] text-white">
                        {item.title}
                      </h3>
                      <p className="text-lg font-light leading-relaxed text-zinc-200">
                        {item.desc}
                      </p>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Interest form */}
        <section
          id="interest"
          aria-labelledby="interest-heading"
          className="relative scroll-mt-24 overflow-hidden bg-[#050505] px-6 py-20 md:px-16 md:py-32"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 -left-40 z-0 h-[420px] w-[420px] rounded-full bg-[#211FFC]/20 blur-3xl"
          />
          <div className="relative z-10 mx-auto grid max-w-[1400px] grid-cols-1 gap-12 md:grid-cols-12 md:gap-20">
            <Reveal className="md:col-span-5">
              <h2
                id="interest-heading"
                className="font-playfair mb-10 text-3xl leading-tight text-balance md:text-5xl"
              >
                Interested? Tell us a little about you and we will follow up.
              </h2>
              <Link
                href="/"
                className={`inline-flex items-center gap-2 text-sm font-medium text-zinc-300 underline-offset-4 transition-colors hover:text-white hover:underline ${focusRing}`}
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to home
              </Link>
            </Reveal>

            <div className="md:col-span-7">
              <BootcampInterestForm />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
