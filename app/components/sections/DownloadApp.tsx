import type { CSSProperties } from "react";
import Image from "next/image";
import { siteConfig } from "@/app/lib/site";
import Reveal from "@/app/components/ui/Reveal";

/*
 * "Try Bill-Track free" banner: text + download button on the left, two app
 * screenshots (Create bill / Invoice list) on the right, cut off by the
 * banner edge. Fades up when scrolled into view (<Reveal>), then the phones
 * rise in. All motion is CSS (keyframes in globals.css) and is switched off
 * for users who prefer reduced motion.
 * Images: public/images/phone-create-bill.png, phone-invoice-list.png
 */

const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

function PhonesMock() {
  return (
    <div className="relative h-[20rem] sm:h-[26rem] lg:h-full lg:min-h-[27rem]">
      {/* Fixed-size stage, scaled down on small screens */}
      <div className="absolute bottom-0 left-1/2 h-[26rem] w-[28rem] -translate-x-1/2 origin-bottom max-sm:scale-[0.75]">
        {/* Back phone: Create bill */}
        <div className="absolute top-20 left-0 w-56 motion-safe:in-view:animate-phone-in" style={delay(200)}>
          <Image
            src="/images/phone-create-bill.png"
            alt="Bill-Track app: create a bill by tapping items from your product list"
            width={740}
            height={1470}
            sizes="224px"
            className="h-auto w-full drop-shadow-[0_24px_30px_rgba(124,45,18,0.25)]"
          />
        </div>

        {/* Front phone: Invoice list */}
        <div className="absolute top-0 right-0 z-10 w-60 motion-safe:in-view:animate-phone-in" style={delay(450)}>
          <Image
            src="/images/phone-invoice-list.png"
            alt="Bill-Track app: invoice list with SMS, WhatsApp, print and details for each bill"
            width={887}
            height={1774}
            sizes="240px"
            className="h-auto w-full drop-shadow-[0_24px_30px_rgba(124,45,18,0.3)]"
          />
        </div>
      </div>
    </div>
  );
}

export default function DownloadApp() {
  return (
    <section id="download" className="bg-white py-10 lg:py-16">
      <div className="mx-auto max-w-7xl px-4">
        <Reveal>
          <div className="relative grid overflow-hidden rounded-3xl lg:min-h-[27rem] border border-orange-100 bg-linear-to-br from-white via-orange-50 to-orange-100/70 lg:grid-cols-2">
            {/* Concentric rings behind the phones */}
            <div aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 lg:left-3/4">
              {[260, 460, 660].map((size, i) => (
                <span
                  key={size}
                  className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-orange-200/60 motion-safe:in-view:animate-ring-pulse"
                  style={{ width: size, height: size, ...delay(i * 600) }}
                />
              ))}
            </div>

            {/* Text */}
            <div className="relative z-10 flex flex-col justify-center px-6 pt-10 pb-6 sm:px-12 lg:py-16 lg:pl-16">
              <h2 className="text-3xl font-bold tracking-tight text-balance text-zinc-900 sm:text-4xl">
                Try {siteConfig.name} <span className="text-primary">free</span> on your phone
              </h2>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-zinc-600">
                Begin on the Free plan — make quick bills on this mobile billing app.
              </p>
              <div>
                <a
                  href={siteConfig.appDownloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="downloadapp mt-8 inline-flex items-center gap-3 rounded-lg bg-primary px-6 py-3.5 text-lg font-semibold text-white transition hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
                >
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v12m0 0l-5-5m5 5l5-5" className="motion-safe:animate-arrow-drop" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 20h14" />
                  </svg>
                  Download App
                </a>
              </div>
            </div>

            {/* Phones */}
            <PhonesMock />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
