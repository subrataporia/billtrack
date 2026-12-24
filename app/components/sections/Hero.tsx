import Image from "next/image";
import { siteConfig } from "@/app/lib/site";
import Highlight from "@/app/components/ui/Highlight";
import HeroFloatingCards from "@/app/components/ui/HeroFloatingCards";


// Avatars for the "registered users" row (stock photos; sources in public/images/avatars/SOURCES.md)
const avatars = [1, 2, 3, 4, 5].map((n) => `/images/avatars/user-${n}.webp`);

export default function Hero() {
  return (
    <div className="relative flex min-h-screen w-full items-center overflow-hidden bg-white">
    {/* Warm Light Apricot & Coral */}
    <div
        className="absolute inset-0 z-0"
        style={{
        backgroundImage: `
            radial-gradient(circle at 20% 80%, rgba(255, 220, 190, 0.03) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(255, 245, 238, 0.05) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(255, 210, 180, 0.15) 0%, transparent 50%)`,
        }}
    />
        {/* Content: vertically centred in the screen; extra top padding clears the fixed navbar */}
        <section className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-4 pt-28 pb-16 lg:grid-cols-2 lg:pt-32 lg:pb-24">
          {/* Left: text content */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-3 rounded-full border border-zinc-300 bg-white/70 py-1.5 pl-1.5 pr-5 text-sm text-zinc-900">
              <span className="rounded-full bg-primary px-3 py-0.5 text-xs font-medium text-white">
                New
              </span>
              Billing app for small businesses
            </div>

            {/* Heading: same style as the section headings (Highlight underline).
                data-visible starts the underline drawing on load; no <Reveal> fade here
                so the heading paints right away. */}
            <h1
              data-visible="true"
              className="mt-8 text-5xl font-bold leading-[1.1] tracking-tight text-balance text-zinc-900 sm:text-6xl"
            >
              Billing <Highlight>in your pocket</Highlight>
            </h1>

            {/* Description */}
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-600">
              Bill customers, send bills by SMS or WhatsApp and print receipts on
              a POS printer — all from one mobile app.
            </p>

            {/* Download button */}
            <a
              href={siteConfig.appDownloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 rounded-lg bg-primary px-6 py-3.5 text-lg font-semibold text-white transition hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
            >
              {/* Download icon: the arrow bobs into the tray (arrow-drop in globals.css) */}
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 4v12m0 0l-5-5m5 5l5-5"
                  className="motion-safe:animate-arrow-drop"
                />
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 20h14" />
              </svg>
              Download App
            </a>

            {/* Registered users */}
            <div className="mt-10">
              <div className="flex -space-x-3">
                {avatars.map((src) => (
                  <Image
                    key={src}
                    src={src}
                    alt=""
                    width={48}
                    height={48}
                    className="h-12 w-12 rounded-full border-2 border-white bg-zinc-200 object-cover"
                  />
                ))}
              </div>
              <p className="mt-4 flex items-center gap-3 text-zinc-600">
                <span className="rounded-full bg-zinc-800 px-3 py-1 font-semibold text-white">
                  500+
                </span>
                registered users
              </p>
            </div>
          </div>

          {/* Right: phone screenshots with floating bill cards around them */}
          <div className="flex justify-center lg:justify-end">
          <div className="relative flex">
            <HeroFloatingCards />

            {/* Phone 1 (hero1): dashboard with live chart + invoice list */}
            <div className="relative z-0 w-44 sm:w-56 lg:w-64">
              <Image
                src="/images/hero1.webp"
                alt="Bill-Track app home screen with today's sales chart and recent invoices"
                width={1281}
                height={2652}
                sizes="(min-width: 1024px) 256px, (min-width: 640px) 224px, 176px"
                loading="eager"
                className="h-auto w-full drop-shadow-2xl"
              />
            </div>

            {/* Phone 2 (hero2): all invoices (in front, offset down, smaller than phone 1) */}
            <div className="relative z-10 -ml-6 mt-10 w-36 sm:w-48 lg:-ml-8 lg:mt-14 lg:w-56">
              <Image
                src="/images/hero2.webp"
                alt="Bill-Track app showing the list of all invoices"
                width={1281}
                height={2652}
                sizes="(min-width: 1024px) 224px, (min-width: 640px) 192px, 144px"
                loading="eager"
                className="h-auto w-full drop-shadow-2xl"
              />
            </div>
          </div>
          </div>
        </section>
    </div>
  )
}
