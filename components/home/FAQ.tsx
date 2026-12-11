import { Plus } from "lucide-react";
import DiscoveryCallButton from "@/components/site/DiscoveryCallButton";
import { SECTION_IDS } from "@/lib/site";

const FAQS = [
  {
    q: "What does it cost?",
    a: "It depends on the scope of work. We quote after the free discovery call.",
  },
  {
    q: "How long does it take?",
    a: "It depends on scope. Your proposal includes a clear timeline.",
  },
  {
    q: "Do I need technical skills?",
    a: "No. We build it with you and train your team.",
  },
  {
    q: "What do I need to bring?",
    a: "Your time and an honest picture of where your week goes.",
  },
  {
    q: "What happens after the free call?",
    a: "If there is a fit, we send you a scoped proposal.",
  },
];

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function FAQ() {
  return (
    <section
      id={SECTION_IDS.faq}
      aria-labelledby="faq-heading"
      className="relative scroll-mt-24 border-b border-white/10 bg-[#020202] px-6 py-16 text-white md:px-16 md:py-32"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(FAQ_JSON_LD).replace(/</g, "\\u003c"),
        }}
      />
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 md:grid-cols-12 md:gap-x-10 lg:gap-x-16 xl:gap-x-24">
        <div className="md:col-span-5">
          <span className="mb-8 inline-block border border-white/30 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-zinc-200 md:text-base">
            FAQ
          </span>
          <h2
            id="faq-heading"
            className="mb-10 font-playfair text-4xl leading-tight md:text-6xl"
          >
            Frequently <span className="italic text-zinc-300">asked</span>{" "}
            questions.
          </h2>
          <DiscoveryCallButton />
        </div>

        <div className="md:col-span-7">
          {FAQS.map(({ q, a }) => (
            <details
              key={q}
              className="group border-b border-white/15 first:border-t"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-light text-white marker:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:text-2xl [&::-webkit-details-marker]:hidden">
                <h3 className="font-light">{q}</h3>
                <Plus
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
                />
              </summary>
              <p className="max-w-2xl pb-6 text-lg font-light leading-relaxed text-zinc-200">
                {a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
