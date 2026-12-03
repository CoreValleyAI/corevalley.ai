import { AltitudeRail } from "@/components/home/altitude-rail";
import { BuiltOn } from "@/components/home/built-on";
import { CasesSection } from "@/components/home/cases-section";
import { FiguresSection } from "@/components/home/figures-section";
import { GrowSection } from "@/components/home/grow-section";
import { Hero } from "@/components/home/hero";
import { Close, FaqSection } from "@/components/home/sections";
import { StartSection } from "@/components/home/start-section";
import { TrustSection } from "@/components/home/trust-section";
import { WhatSection } from "@/components/home/what-section";
import { WhySection } from "@/components/home/why-section";
import { Page } from "@/components/motion/page";
import { HOME } from "@/copy/en/home";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: HOME.meta.title,
  absoluteTitle: true,
  description: HOME.meta.description,
  path: "/",
});

/**
 * The home page: a corporate overview. Below the hero each block answers
 * one question a first visit brings, as one instrument reading the same
 * valley, and links to the page that owns the detail.
 */
export default function HomePage() {
  return (
    <Page>
      <Hero />
      <BuiltOn />

      {/* What we do: Run, Build and Scale as three elevations of one platform. */}
      <WhatSection />

      {/* Why here and not a cloud abroad, on one switch. */}
      <WhySection />

      {/* The figures we stand behind, each with its limit. */}
      <FiguresSection />

      {/* How workload data is protected, and what does leave Nepal. */}
      <TrustSection />

      {/* What the platform is for: illustrative workloads. */}
      <CasesSection />

      {/* Where to begin, and how to move up. */}
      <GrowSection />

      {/* What happens after the button. */}
      <StartSection />

      <FaqSection />
      <Close />

      <AltitudeRail items={HOME.rail} />
    </Page>
  );
}
