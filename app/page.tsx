import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import LegacyAnchorRedirect from "@/components/site/LegacyAnchorRedirect";
import Hero from "@/components/home/Hero";
import ProofStrip from "@/components/home/ProofStrip";
import WhatWeBuild from "@/components/home/WhatWeBuild";
import HowItWorks from "@/components/home/HowItWorks";
import WhoItsFor from "@/components/home/WhoItsFor";
import ChamberEngagement from "@/components/home/ChamberEngagement";
import About from "@/components/home/About";
import FAQ from "@/components/home/FAQ";
import FinalCTA from "@/components/home/FinalCTA";

// B2B-first homepage (requirements v2.1). Testimonials (section 7) and
// DC Chamber results are Phase 2 and intentionally not rendered.
export default function Home() {
  return (
    <>
      <LegacyAnchorRedirect />
      <SiteHeader />
      <main id="main-content">
        <Hero />
        <ProofStrip />
        <WhatWeBuild />
        <HowItWorks />
        <WhoItsFor />
        <ChamberEngagement />
        <About />
        <FAQ />
        <FinalCTA />
      </main>
      <SiteFooter />
    </>
  );
}
