import { siteConfig } from "@/app/lib/site";
import Reveal from "@/app/components/ui/Reveal";
import Highlight from "@/app/components/ui/Highlight";
import IndustryMarquee from "@/app/components/ui/IndustryMarquee";

/*
 * "Business solutions" section: drifting columns of shop photos on top
 * (<IndustryMarquee>, the only client part), a static heading and the
 * download button below.
 * Business types and photos: app/lib/industries.ts
 */
export default function Industry() {
  return (
    <section id="industries" aria-labelledby="industries-title" className="relative overflow-hidden bg-linear-to-b from-white via-zinc-200 to-white py-20 lg:py-28 scroll-mt-24">
      <IndustryMarquee />

      {/* Heading: same style as the other sections; sits above the column lines */}
      <Reveal className="relative z-10 mx-auto mt-10 max-w-3xl px-4 text-center lg:mt-12">
        <p className="text-xs font-semibold tracking-[0.2em] text-zinc-500 uppercase">Business solutions</p>
        <h2 id="industries-title" className="mt-6 text-3xl font-bold tracking-tight text-balance text-zinc-900 sm:text-5xl">
          <span className="block">Made Made For Shops</span>
          <Highlight>Across 90 Business Types</Highlight>
        </h2>
        <p className="mt-6 text-lg text-balance text-zinc-600">
          From kirana stores to garages — a retail billing app that fits smoothly.
        </p>
        <a
          href={siteConfig.appDownloadUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="downloadapp mt-8 inline-flex items-center gap-3 rounded-lg bg-primary px-6 py-3.5 text-lg font-semibold text-white transition hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v12m0 0l-5-5m5 5l5-5" className="motion-safe:animate-arrow-drop" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 20h14" />
          </svg>
          Download App
        </a>
      </Reveal>
    </section>
  );
}
