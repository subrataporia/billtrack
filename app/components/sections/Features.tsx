import type { ReactNode } from "react";
import { siteConfig } from "@/app/lib/site";
import Reveal from "@/app/components/ui/Reveal";
import Highlight from "@/app/components/ui/Highlight";

/*
 * "Features" section: 6 feature cards on a background image.
 * Background: public/images/features-bg.svg (replace it with your own image,
 * same path, or change the url below).
 */

const iconProps = {
  className: "h-7 w-7",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/* Icon animations (keyframes in globals.css, "Features" card icons). They loop
 * once the card's <Reveal> is in view and stay still with reduced motion. */

// A text line that writes itself, then fades and repeats
function WriteLine({ d, delay }: { d: string; delay: number }) {
  return (
    <path
      d={d}
      pathLength={1}
      strokeDasharray={1}
      className="motion-safe:in-view:animate-icon-write"
      style={{ animationDelay: `${delay}s` }}
    />
  );
}

// Calculator keys, in the order they light up (typing rhythm)
const calcKeys: [number, number, number][] = [
  [8, 11, 0], [12, 11, 0.9], [16, 11, 1.5],
  [8, 15, 0.3], [12, 15, 1.2], [16, 15, 1.8],
  [8, 19, 0.6], [12, 19, 2.1], [16, 19, 0.45],
];

const features: { title: string; description: string; icon: ReactNode }[] = [
  {
    title: "GST & Non-GST Billing",
    description: "Clean, customised bills ready for every day sale.",
    icon: (
      <svg {...iconProps}>
        <path d="M6 2h12v20l-3-2-3 2-3-2-3 2V2z" />
        <WriteLine d="M9 7h6" delay={0} />
        <WriteLine d="M9 11h6" delay={0.3} />
        <WriteLine d="M9 15h3" delay={0.6} />
      </svg>
    ),
  },
  {
    title: "Invoice Management",
    description: "Share bills using online GST invoice billing app.",
    icon: (
      <svg {...iconProps}>
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
        <path d="M14 2v6h6" />
        <WriteLine d="M8 13h8" delay={0.2} />
        <WriteLine d="M8 17h5" delay={0.5} />
      </svg>
    ),
  },
  {
    title: "Accounting",
    description: "Manage expenses, bank reconciliation, accounts, and cash flow.",
    icon: (
      <svg {...iconProps}>
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <path d="M8 6h8" />
        {calcKeys.map(([x, y, delay]) => (
          <path
            key={`${x}-${y}`}
            d={`M${x} ${y}h.01`}
            className="motion-safe:in-view:animate-icon-key"
            style={{ animationDelay: `${delay}s` }}
          />
        ))}
      </svg>
    ),
  },
  {
    title: "Sales Analytics",
    description: "Check how your sales move, on every plan.",
    icon: (
      <svg {...iconProps}>
        <path d="M3 20h18" />
        {["M7 16v-4", "M12 16V8", "M17 16v-7"].map((d, i) => (
          <path
            key={d}
            d={d}
            className="origin-bottom [transform-box:fill-box] motion-safe:in-view:animate-icon-bar"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </svg>
    ),
  },
  {
    title: "Business Reports",
    description: "Review performance using ready reports.",
    icon: (
      <svg {...iconProps}>
        <path d="M21 12A9 9 0 1112 3" />
        <path d="M21 12h-9V3a9 9 0 019 9z" className="motion-safe:in-view:animate-icon-slice" />
      </svg>
    ),
  },
  {
    title: "E-way Bills",
    description: "Prepare e-way bills for goods on the road.",
    icon: (
      <svg {...iconProps}>
        <g className="motion-safe:in-view:animate-icon-drive">
          <path d="M1 6h14v10H1zM15 10h4l3 3v3h-7z" />
          <circle cx="6" cy="18" r="2" />
          <circle cx="18" cy="18" r="2" />
        </g>
      </svg>
    ),
  },
];
export default function Features() {
  return (
    <section
      id="features"
      className="relative overflow-hidden bg-[#f6f6f7] bg-[url(/images/features-bg.svg)] bg-cover bg-center py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4">
        {/* Heading */}
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-zinc-500 uppercase">Features</p>
          <h2 className="mt-6 text-3xl font-bold tracking-tight text-balance text-zinc-900 sm:text-5xl">
            A One-stop Billing Solution to <Highlight>Run Your Daily Business</Highlight>
          </h2>
          <p className="mt-6 text-lg text-balance text-zinc-600">
            {/* \u2011 = non-breaking hyphen, so "e-way" never splits across lines */}
            GST invoices, accounting, reports and e{"\u2011"}way bills — all in one app on your phone.
          </p>
        </Reveal>

        {/* Cards */}
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <li key={feature.title}>
              <Reveal className="h-full" delay={(i % 3) * 100}>
                <article className="group h-full rounded-3xl border border-black/10 bg-white p-6 shadow-xl shadow-black/5 backdrop-blur-sm sm:p-7">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/15 bg-linear-to-b from-white to-primary/10 text-primary shadow-md shadow-primary/10 transition duration-300 ease-out group-hover:-rotate-6 group-hover:scale-110 motion-reduce:transition-none">
                    {feature.icon}
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-zinc-900">{feature.title}</h3>
                  <p className="mt-2 leading-relaxed text-zinc-600">{feature.description}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        {/* Download button */}
        <Reveal className="mt-12 text-center">
          <a
            href={siteConfig.appDownloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="downloadapp inline-flex items-center gap-3 rounded-lg bg-primary px-6 py-3.5 text-lg font-semibold text-white transition hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v12m0 0l-5-5m5 5l5-5" className="motion-safe:animate-arrow-drop" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 20h14" />
            </svg>
            Download App
          </a>
        </Reveal>
      </div>
    </section>
  );
}
