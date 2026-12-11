import B2BInquiryForm from "@/components/forms/B2BInquiryForm";
import DiscoveryCallButton from "@/components/site/DiscoveryCallButton";
import { CONTACT_EMAIL, SECTION_IDS } from "@/lib/site";

export default function FinalCTA() {
  return (
    <section
      id={SECTION_IDS.contact}
      aria-labelledby="final-cta-heading"
      className="relative scroll-mt-24 bg-black px-6 py-16 text-white md:px-16 md:py-32"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-14 md:grid-cols-2 md:gap-24">
        <div>
          <span className="mb-8 inline-block border border-white/30 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-zinc-200 md:text-base">
            Get started
          </span>
          <h2 id="final-cta-heading" className="mb-6 font-playfair text-4xl leading-tight md:mb-8 md:text-6xl">
            Ready to get your time back?
          </h2>
          <p className="mb-10 max-w-lg text-lg font-light leading-relaxed text-zinc-300 md:text-xl">
            Book a free call to talk through where your week goes.
          </p>
          <DiscoveryCallButton />
          <p className="mt-10 max-w-lg text-base font-light leading-relaxed text-zinc-300">
            Prefer to write? Send us a few details using the form and we will get back to you. You can also email{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-white underline underline-offset-4 hover:text-zinc-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </div>

        <div className="flex flex-col border border-white/15 bg-[#050505] p-6 md:p-10 [&>*]:flex-1">
          <B2BInquiryForm />
        </div>
      </div>
    </section>
  );
}
