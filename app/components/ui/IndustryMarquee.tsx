"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { industries, type Industry } from "@/app/lib/industries";
import { useReducedMotion } from "@/app/lib/useReducedMotion";

/*
 * Columns of industry photo cards that drift slowly from top to bottom, each
 * at its own speed and phase, fading in at the top and out at the bottom.
 *
 * How the loop works: each column's track holds its card list twice. The
 * `marquee-down` keyframes (globals.css) move the track from -50% to 0, so
 * the second copy lands exactly where the first began and the restart is
 * invisible. Every card has the same bottom padding, so both copies are
 * exactly the same height.
 *
 * Odd columns (1, 3, 5...) sit --stagger lower than even ones, as whole
 * columns: window, fade and line move together, so cards enter and leave
 * along the same zigzag. Every column still moves top to bottom.
 *
 * Columns: 3 on mobile, 6 from md, 9 from xl. A column pauses while hovered;
 * all of them pause off screen, in a hidden tab, with the pause button, and
 * start paused for users who prefer reduced motion.
 */

// Fixed values (no Math.random) so server and client render the same HTML.
// duration = seconds per loop; offset = how far into its loop the column
// starts; line = length of the decorative line below it (px).
const COLUMNS = [
  { duration: 24, offset: 0.1, line: 220 },
  { duration: 32, offset: 0.55, line: 150 },
  { duration: 20, offset: 0.3, line: 200 },
  { duration: 28, offset: 0.8, line: 130 },
  { duration: 35, offset: 0.45, line: 180 },
  { duration: 23, offset: 0.7, line: 160 },
  { duration: 30, offset: 0.2, line: 210 },
  { duration: 21, offset: 0.9, line: 140 },
  { duration: 26, offset: 0.4, line: 230 },
];

// Per-column values handed to CSS (read by the marquee-down animation in globals.css)
const columnVars = ({ duration, offset, line }: (typeof COLUMNS)[number]) =>
  ({
    "--duration": `${duration}s`,
    "--delay": `-${(duration * offset).toFixed(2)}s`,
    "--line": `${line}px`,
  }) as CSSProperties;

// A copy must be taller than the visible area or a gap would show at the top,
// so short columns borrow cards. They borrow from columns at least 4 places
// away, so the same business never shows in two neighbouring columns.
const MIN_CARDS = 4;
const BORROW_DISTANCE = 4;

const ownCards = (column: number) => industries.filter((_, i) => i % COLUMNS.length === column);

function cardsForColumn(column: number): Industry[] {
  const cards = ownCards(column);
  for (let step = 0; step < COLUMNS.length && cards.length < MIN_CARDS; step++) {
    const lender = (column + BORROW_DISTANCE + step) % COLUMNS.length;
    if (Math.abs(lender - column) < BORROW_DISTANCE && step < COLUMNS.length - BORROW_DISTANCE) continue;
    const extra = ownCards(lender).find((card) => !cards.includes(card));
    if (extra) cards.push(extra);
  }
  return cards;
}

const COLUMN_CARDS = COLUMNS.map((_, i) => cardsForColumn(i));

// Which columns exist at each screen size
const columnVisibility = (i: number) => (i < 3 ? "flex" : i < 6 ? "hidden md:flex" : "hidden xl:flex");

function IndustryCard({ industry, decorative }: { industry: Industry; decorative: boolean }) {
  return (
    <div className="relative mx-auto aspect-[300/336] w-full max-w-[150px] overflow-hidden rounded-[14px] bg-zinc-200 shadow-sm shadow-black/10 transition duration-300 ease-out hover:z-10 hover:scale-[1.05] hover:shadow-lg hover:shadow-black/20 motion-reduce:transition-none">
      <Image
        src={industry.image}
        alt={decorative ? "" : industry.alt}
        fill
        sizes="(min-width: 1280px) 150px, (min-width: 768px) 130px, 34vw"
        className="object-cover"
      />
      <span className="absolute inset-x-0 bottom-0 truncate bg-black/55 px-2.5 py-1.5 text-[11px] font-medium text-white sm:text-xs xl:text-[13px]">
        {industry.name}
      </span>
    </div>
  );
}

export default function IndustryMarquee() {
  const rootRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  // null until the user presses the button: reduced-motion users start paused
  const [pauseChoice, setPauseChoice] = useState<boolean | null>(null);
  const [inView, setInView] = useState(false);
  const [pageHidden, setPageHidden] = useState(false);

  const paused = pauseChoice ?? reducedMotion;
  const running = inView && !pageHidden && !paused;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(root);
    const onVisibility = () => setPageHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div ref={rootRef} data-running={running} className="group/marquee relative mx-auto max-w-[1440px] px-4">
      {/* --stagger: how much lower the odd columns sit */}
      <div className="grid grid-cols-3 items-start gap-3 [--stagger:40px] md:grid-cols-6 md:gap-4 md:[--stagger:56px] xl:grid-cols-9 xl:gap-6 xl:[--stagger:72px]">
        {COLUMNS.map((column, i) => (
          <div
            key={i}
            style={columnVars(column)}
            className={`group/col relative flex-col odd:mt-(--stagger) ${columnVisibility(i)}`}
          >
            {/* Visible window: cards fade in at the top and out at the bottom */}
            <div className="-mx-3 h-[300px] overflow-hidden px-3 [mask-image:linear-gradient(to_bottom,transparent_0%,#000_15%,#000_80%,transparent_100%)] md:h-[380px] xl:h-[440px]">
              <div className="animate-marquee-down group-hover/col:[animation-play-state:paused] group-data-[running=false]/marquee:[animation-play-state:paused]">
                {[0, 1].map((copy) => (
                  <ul key={copy} aria-hidden={copy === 1 || undefined}>
                    {COLUMN_CARDS[i].map((industry) => (
                      <li key={industry.id} className="pb-3 xl:pb-3.5">
                        <IndustryCard industry={industry} decorative={copy === 1} />
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>

            {/* Thin static line from the column's own bottom edge, so it follows the zigzag */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-full left-1/2 h-(--line) w-px bg-linear-to-b from-zinc-300 to-transparent"
            />
          </div>
        ))}
      </div>

      {/* Moving content needs a way to stop it (WCAG 2.2.2) */}
      <button
        type="button"
        onClick={() => setPauseChoice(!paused)}
        aria-label={paused ? "Play the business types animation" : "Pause the business types animation"}
        className="absolute right-4 bottom-0 z-20 grid size-9 cursor-pointer place-items-center rounded-full border border-zinc-200 bg-white text-zinc-700 shadow-sm transition hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        {paused ? (
          <svg viewBox="0 0 24 24" className="ml-0.5 size-4 fill-current" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
            <path d="M6 5h4v14H6zm8 0h4v14h-4z" />
          </svg>
        )}
      </button>
    </div>
  );
}
