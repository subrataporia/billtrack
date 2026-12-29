import type { CSSProperties, ReactNode } from "react";
import { siteConfig } from "@/app/lib/site";
import Reveal from "@/app/components/ui/Reveal";
import AutoplayVideo from "@/app/components/ui/AutoplayVideo";
import Highlight from "@/app/components/ui/Highlight";

/*
 * "Why choose us" section: 6 cards in a 3 x 2 grid.
 * Every illustration is plain HTML/SVG (no images). Each card fades up when
 * scrolled into view (<Reveal>), then its illustration animates with the
 * `in-view:` variant. Keyframes live in globals.css ("Why choose us" block)
 * and are switched off for users who prefer reduced motion.
 *
 * The "Print bill" card autoplays a muted, looping video (<AutoplayVideo>) that
 * fills the card. Until a file exists at the path below, the card shows its
 * animated mock instead.
 */

const videos = {
  // TODO: add this file (short, muted, ~1-3 MB, portrait or square)
  print: "/videos/print-bill.mp4",
};

const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

const cardClass =
  "relative flex h-full min-h-[23rem] flex-col overflow-hidden rounded-[1.75rem] border border-orange-100 bg-linear-to-br from-white via-white to-orange-50 shadow-xl shadow-orange-900/5 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-orange-900/10";

/* ---------------- Small shared pieces ---------------- */

function Check({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

/* Three little "attention" dashes that flash */
function Sparks({ className, style }: { className: string; style?: CSSProperties }) {
  return (
    <svg
      className={`absolute h-9 w-9 origin-bottom-left motion-safe:in-view:animate-burst ${className}`}
      style={style}
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
    >
      <path d="M8 13 6 4M13 17l7-7M16 23l9-1" />
    </svg>
  );
}

function IconTile({ className, children }: { className: string; children: ReactNode }) {
  return (
    <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${className}`}>
      {children}
    </span>
  );
}

/* Blurred shop shelves behind the phone / printer */
function ShopBackdrop({ children }: { children: ReactNode }) {
  return (
    <div aria-hidden="true" className="relative flex-1 overflow-hidden bg-linear-to-br from-amber-50 via-stone-200 to-stone-400">
      <div className="absolute inset-0 blur-md">
        <div className="absolute top-[18%] left-0 h-3 w-full bg-amber-900/25" />
        <div className="absolute top-[45%] left-0 h-3 w-full bg-amber-900/25" />
        <div className="absolute top-[6%] left-[8%] h-10 w-8 rounded-md bg-orange-300/70" />
        <div className="absolute top-[8%] left-[22%] h-8 w-10 rounded-md bg-stone-500/50" />
        <div className="absolute top-[30%] left-[12%] h-12 w-9 rounded-md bg-emerald-700/40" />
        <div className="absolute top-[28%] right-[10%] h-14 w-12 rounded-md bg-amber-600/50" />
        <div className="absolute top-[5%] right-[20%] h-10 w-10 rounded-full bg-white/70" />
        <div className="absolute top-[32%] right-[30%] h-10 w-8 rounded-md bg-rose-300/50" />
      </div>
      {children}
    </div>
  );
}

/* ---------------- 3D helpers ---------------- */

/* Soft shadow on the "floor" under an object */
function FloorShadow({ className }: { className: string }) {
  return <span className={`absolute rounded-[50%] bg-orange-950/20 blur-md ${className}`} />;
}

/*
 * Fake-3D block (oblique projection): front face, plus a top face and a
 * right side face skewed 45deg. `d` is the depth in px.
 */
function Box3D({
  w,
  h,
  d,
  front,
  top,
  side,
  className = "",
  style,
  children,
}: {
  w: number;
  h: number;
  d: number;
  front: string;
  top: string;
  side: string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  return (
    <div className={`absolute ${className}`} style={{ width: w, height: h, ...style }}>
      <div
        className="absolute left-0 origin-bottom-left"
        style={{ top: -d, width: w, height: d, background: top, transform: "skewX(-45deg)" }}
      />
      <div
        className="absolute top-0 origin-top-left"
        style={{ left: w, width: d, height: h, background: side, transform: "skewY(-45deg)" }}
      />
      <div className="absolute inset-0 overflow-hidden" style={{ background: front }}>
        {children}
      </div>
    </div>
  );
}

/* ---------------- Card 1: GST bill ---------------- */

function GstArt() {
  return (
    <div aria-hidden="true" className="relative mx-auto h-56 w-72">
      <Sparks className="top-0 right-6 text-zinc-800" style={delay(900)} />
      <FloorShadow className="bottom-0 left-4 h-7 w-64" />

      {/* Stack of bills, tilted back in 3D; page edges give it thickness */}
      <div
        className="absolute top-3 left-16 w-44"
        style={{ transform: "perspective(900px) rotateX(16deg) rotateY(-18deg) rotateZ(-4deg)" }}
      >
        <div className="rounded-2xl bg-linear-to-br from-white via-white to-orange-50 p-4 shadow-[5px_5px_0_#ffedd5,10px_10px_0_#fed7aa,14px_14px_0_#fdba74,0_34px_40px_-12px_rgba(124,45,18,0.45)] ring-1 ring-orange-100">
          <div className="flex items-center gap-2">
            <span className="font-heading text-4xl font-extrabold tracking-tight text-primary [text-shadow:0_1px_0_#c2410c,0_2px_0_#c2410c,0_3px_0_#9a3412,0_8px_10px_rgba(124,45,18,0.3)]">
              GST
            </span>
            <span
              className="flex h-7 w-7 items-center justify-center rounded-full bg-linear-to-b from-emerald-400 to-emerald-600 text-white shadow-[inset_0_2px_0_rgba(255,255,255,0.45),0_3px_0_#047857,0_6px_10px_rgba(4,120,87,0.35)] motion-safe:in-view:animate-pop"
              style={delay(900)}
            >
              <Check />
            </span>
          </div>
          <div className="mt-3 space-y-2">
            {[62, 48, 70, 55, 40].map((w, i) => (
              <div key={i} className="flex gap-2">
                <span
                  className="block h-1.5 origin-left rounded-full bg-linear-to-r from-orange-200 to-orange-300 motion-safe:in-view:animate-bar-grow"
                  style={{ width: `${w}%`, ...delay(300 + i * 110) }}
                />
                <span
                  className="ml-auto block h-1.5 w-6 origin-left rounded-full bg-orange-200 motion-safe:in-view:animate-bar-grow"
                  style={delay(360 + i * 110)}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Calculator: raised keys and a thick body */}
      <div className="absolute bottom-4 left-4 w-20 motion-safe:in-view:animate-float" style={delay(400)}>
        <div className="-rotate-12 rounded-xl bg-linear-to-br from-zinc-600 via-zinc-800 to-zinc-900 p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_6px_0_#18181b,0_20px_24px_-6px_rgba(0,0,0,0.45)]">
          <div className="h-4 rounded bg-linear-to-b from-emerald-50 to-zinc-300 shadow-[inset_0_2px_3px_rgba(0,0,0,0.35)]" />
          <div className="mt-1.5 grid grid-cols-3 gap-1">
            {Array.from({ length: 9 }, (_, i) => (
              <span
                key={i}
                className={`h-3 rounded-sm ${
                  i === 5 || i === 8
                    ? "bg-linear-to-b from-orange-300 to-orange-500 shadow-[0_2px_0_#c2410c]"
                    : "bg-linear-to-b from-zinc-400 to-zinc-500 shadow-[0_2px_0_#27272a]"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Coins drop in one by one; each has a rim for thickness */}
      {[
        { right: 40, count: 5 },
        { right: 0, count: 3 },
      ].map((stack, s) => (
        <div key={s} className="absolute bottom-4 h-12 w-14" style={{ right: stack.right }}>
          {Array.from({ length: stack.count }, (_, i) => (
            <span
              key={i}
              className="absolute left-0 h-4 w-14 rounded-[50%] bg-[radial-gradient(ellipse_at_35%_30%,#fef3c7,#fbbf24_45%,#d97706)] shadow-[0_3px_0_#b45309,0_4px_0_#92400e] motion-safe:in-view:animate-coin-drop"
              style={{ bottom: i * 7, ...delay(1100 + s * 500 + i * 120) }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

/* ---------------- Card 2: WhatsApp bill ---------------- */

// Dummy bill shown on the phone (same numbers as the bill in About.tsx)
const sampleBill = {
  shop: "Shree Kirana Store",
  no: "INV/26-27/9",
  items: [
    { name: "Basmati rice 5 kg", qty: 1, amount: "450.00" },
    { name: "Sunflower oil 1 L", qty: 2, amount: "360.00" },
    { name: "Toor dal 1 kg", qty: 1, amount: "160.00" },
    { name: "Tea 250 g", qty: 1, amount: "140.00" },
  ],
  totals: [
    { label: "Subtotal", amount: "1,110.00" },
    { label: "CGST 2.5%", amount: "27.75" },
    { label: "SGST 2.5%", amount: "27.75" },
  ],
  total: "1,165.50",
};

/* GST bill as the customer sees it in the chat; rows fill in one by one */
function BillTemplate() {
  const totalsStart = 800 + sampleBill.items.length * 200;
  return (
    <div className="overflow-hidden rounded-lg border border-zinc-200 bg-white text-[9px] leading-tight text-zinc-600">
      <div className="flex items-center justify-between bg-primary px-2 py-1.5 text-white">
        <span className="font-heading text-[10px] font-bold">{sampleBill.shop}</span>
        <span className="text-[7px] font-semibold tracking-wide uppercase">Tax invoice</span>
      </div>

      <div className="px-2 pt-1.5 pb-2">
        <div className="flex justify-between text-[8px] text-zinc-500">
          <span>{sampleBill.no}</span>
          <span>Cash sale</span>
        </div>

        <div className="mt-1.5 grid grid-cols-[1fr_1.5rem_3rem] rounded-sm bg-orange-50 px-1 py-0.5 text-[8px] font-semibold text-zinc-700">
          <span>Item</span>
          <span className="text-center">Qty</span>
          <span className="text-right">Amount</span>
        </div>
        {sampleBill.items.map((item, i) => (
          <div
            key={item.name}
            className="grid grid-cols-[1fr_1.5rem_3rem] border-b border-zinc-100 px-1 py-[3px] motion-safe:in-view:animate-row-in"
            style={delay(800 + i * 200)}
          >
            <span className="truncate font-medium text-zinc-900">{item.name}</span>
            <span className="text-center">{item.qty}</span>
            <span className="text-right">{item.amount}</span>
          </div>
        ))}

        <div className="mt-1 space-y-0.5 px-1 motion-safe:in-view:animate-row-in" style={delay(totalsStart)}>
          {sampleBill.totals.map((row) => (
            <div key={row.label} className="flex justify-between">
              <span>{row.label}</span>
              <span>{row.amount}</span>
            </div>
          ))}
        </div>
        <div
          className="mt-1.5 flex justify-between rounded-sm bg-primary/10 px-1 py-1 text-[11px] font-bold text-zinc-900 motion-safe:in-view:animate-row-in"
          style={delay(totalsStart + 200)}
        >
          <span>Total</span>
          <span>₹{sampleBill.total}</span>
        </div>
      </div>
    </div>
  );
}

function WhatsAppArt() {
  return (
    <ShopBackdrop>
      <Sparks className="top-6 right-8 text-white" style={delay(600)} />

      {/* Phone turned in 3D, cut off by the card edge */}
      <div
        className="absolute top-6 left-1/2 w-60 -translate-x-1/2 -rotate-6 overflow-hidden rounded-t-[2rem] border-[6px] border-b-0 border-zinc-900 bg-white shadow-[9px_6px_0_#3f3f46,0_34px_50px_-10px_rgba(0,0,0,0.55)]"
        style={{ transform: "perspective(900px) rotateY(-16deg) rotateX(6deg)" }}
      >
        <div className="flex items-center justify-between bg-emerald-700 px-4 pt-2 text-[9px] font-semibold text-white/90">
          <span>9:41</span>
          <span className="h-1.5 w-7 rounded-full bg-white/50" />
        </div>
        <div className="flex items-center gap-2 bg-linear-to-b from-emerald-700 to-emerald-800 px-3 pt-2 pb-2.5 text-white">
          <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 5l-7 7 7 7" />
          </svg>
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-linear-to-b from-emerald-400 to-emerald-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]">
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm5.3 13.6c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.6 2.1 1.1 1 2 1.3 2.3 1.4.3.2.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.1.1.6-.1 1.1z" />
            </svg>
          </span>
          <span className="text-xs font-semibold">{sampleBill.shop}</span>
        </div>

        {/* Chat: the bill arrives as a message */}
        <div className="relative h-80 bg-[#e7efe1] p-2">
          <div
            className="relative rounded-xl rounded-tl-sm bg-white p-1.5 shadow-[0_3px_0_#d4d4d8,0_12px_20px_-6px_rgba(0,0,0,0.3)] motion-safe:in-view:animate-row-in"
            style={delay(400)}
          >
            <BillTemplate />
            <div className="flex items-center justify-between px-1 pt-1.5 pb-0.5 text-[8px] text-zinc-500">
              <span>Thank you for shopping with us!</span>
              <span>10:24</span>
            </div>
          </div>
        </div>
      </div>
    </ShopBackdrop>
  );
}

/* ---------------- Card 3: SMS bill ---------------- */

function SmsArt() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute right-0 -bottom-20 h-64 w-48">
      <div className="absolute -right-10 bottom-0 h-56 w-56 rounded-full bg-orange-100/70" />
      <Sparks className="-top-6 left-0 text-zinc-800" style={delay(1300)} />

      <div className="absolute top-0 left-2 h-72 w-36 rotate-[14deg]" style={{ transform: "perspective(800px) rotateY(-22deg)" }}>
        <div
          className="h-full w-full rounded-[1.75rem] bg-linear-to-br from-zinc-500 via-zinc-800 to-zinc-950 p-1.5 shadow-[9px_7px_0_#27272a,0_30px_40px_-10px_rgba(124,45,18,0.5)] motion-safe:in-view:animate-phone-ring"
          style={delay(800)}
        >
          <div className="relative flex h-full w-full items-start justify-center overflow-hidden rounded-[1.4rem] bg-linear-to-b from-white to-orange-100 pt-16">
            <span className="absolute top-2 left-1/2 h-1.5 w-10 -translate-x-1/2 rounded-full bg-zinc-800" />
            {/* Glass reflection */}
            <span className="absolute inset-0 bg-linear-to-br from-white/70 via-transparent to-transparent" />

            {/* Envelope with an unread badge */}
            <div className="relative motion-safe:in-view:animate-float" style={delay(300)}>
              <svg className="h-16 w-22 drop-shadow-[0_10px_8px_rgba(180,83,9,0.35)]" viewBox="0 0 80 60">
                <defs>
                  <linearGradient id="wcu-env" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#fde68a" />
                    <stop offset="1" stopColor="#f59e0b" />
                  </linearGradient>
                  <linearGradient id="wcu-flap" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#fbbf24" />
                    <stop offset="1" stopColor="#d97706" />
                  </linearGradient>
                </defs>
                <rect x="2" y="7" width="76" height="52" rx="7" fill="#b45309" />
                <rect x="2" y="2" width="76" height="52" rx="7" fill="url(#wcu-env)" />
                <path d="M3 50L32 28M77 50L48 28" stroke="#d97706" strokeWidth="2" strokeLinecap="round" />
                <path d="M5 6l35 26L75 6" fill="url(#wcu-flap)" stroke="#d97706" strokeWidth="2" strokeLinejoin="round" />
                <path d="M10 5h18" stroke="#fff" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span
                className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#fca5a5,#ef4444_50%,#b91c1c)] text-xs font-bold text-white shadow-[0_3px_6px_rgba(185,28,28,0.5)] ring-2 ring-white motion-safe:in-view:animate-pop"
                style={delay(1100)}
              >
                1
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Card 4: Predefined product items ---------------- */

function Barcode({ className }: { className: string }) {
  return (
    <span className={`absolute rounded-sm bg-white p-0.5 ${className}`}>
      <span className="block h-full w-full bg-[repeating-linear-gradient(90deg,#27272a_0_1px,transparent_1px_3px)]" />
    </span>
  );
}

const cardboard = {
  front: "linear-gradient(180deg,#fcd34d,#f59e0b)",
  top: "linear-gradient(90deg,#fef3c7,#fde68a)",
  side: "linear-gradient(180deg,#d97706,#b45309)",
};

function ProductsArt() {
  return (
    <div aria-hidden="true" className="relative mt-auto h-44">
      <FloorShadow className="bottom-0 left-0 h-6 w-full" />

      {/* Cardboard boxes (real top + side faces); the top one drops in */}
      <Box3D w={100} h={58} d={16} className="bottom-2 left-0" {...cardboard}>
        <span className="absolute inset-y-0 left-1/2 w-4 -translate-x-1/2 bg-amber-100/50" />
        <Barcode className="bottom-2 left-2 h-4 w-9" />
      </Box3D>
      <Box3D
        w={66}
        h={40}
        d={12}
        className="bottom-[72px] left-2 motion-safe:in-view:animate-coin-drop"
        style={delay(500)}
        {...cardboard}
      >
        <Barcode className="right-2 bottom-2 h-3.5 w-8" />
      </Box3D>

      {/* Clipboard turned in 3D: items get ticked one by one, on a loop */}
      <div
        className="absolute bottom-3 left-[126px] h-36 w-28"
        style={{ transform: "perspective(700px) rotateY(-20deg) rotateZ(5deg)" }}
      >
        <div className="relative h-full rounded-xl bg-linear-to-br from-orange-300 via-orange-400 to-orange-500 p-2 shadow-[6px_6px_0_#c2410c,0_26px_30px_-8px_rgba(124,45,18,0.45)]">
          <span className="absolute -top-2.5 left-1/2 z-10 h-5 w-11 -translate-x-1/2 rounded-md bg-linear-to-b from-zinc-300 via-zinc-400 to-zinc-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_2px_0_#3f3f46]" />
          <div className="h-full space-y-3 rounded-lg bg-linear-to-b from-white to-zinc-50 px-2.5 pt-5 shadow-[inset_0_-2px_0_rgba(0,0,0,0.06)]">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="relative h-5 w-5 shrink-0 rounded-md border-2 border-emerald-500 bg-white">
                  <span
                    className="absolute -inset-0.5 flex items-center justify-center rounded-md bg-linear-to-b from-emerald-400 to-emerald-600 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_2px_0_#047857] motion-safe:in-view:animate-check-loop"
                    style={delay(700 + i * 600)}
                  >
                    <Check className="h-3.5 w-3.5" />
                  </span>
                </span>
                <span className="flex-1 space-y-1">
                  <span className="block h-1.5 w-full rounded-full bg-zinc-200" />
                  <span className="block h-1.5 w-2/3 rounded-full bg-zinc-200" />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Potted plant: round pot with a rim and soil */}
      <div className="absolute right-2 bottom-3 h-24 w-14">
        <div className="absolute bottom-0 left-1 h-10 w-12 rounded-b-2xl bg-linear-to-r from-zinc-200 via-white to-zinc-300 shadow-[0_10px_12px_-4px_rgba(0,0,0,0.25)]" />
        <div className="absolute bottom-8 left-0 h-3.5 w-14 rounded-[50%] bg-linear-to-b from-white to-zinc-300 shadow-[0_2px_0_#d4d4d8]">
          <span className="absolute inset-x-1.5 top-0.5 h-2 rounded-[50%] bg-linear-to-b from-amber-950 to-amber-800" />
        </div>
        <svg className="absolute bottom-9 left-0 h-14 w-14 origin-bottom motion-safe:in-view:animate-sway" viewBox="0 0 56 56">
          <defs>
            <linearGradient id="wcu-leaf" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#86efac" />
              <stop offset="1" stopColor="#15803d" />
            </linearGradient>
          </defs>
          <path d="M28 56C26 40 14 34 6 34c4 10 12 18 22 22z" fill="url(#wcu-leaf)" />
          <path d="M28 56c2-16 14-22 22-22-4 10-12 18-22 22z" fill="url(#wcu-leaf)" />
          <path d="M28 54C20 40 22 16 28 4c6 12 8 36 0 50z" fill="url(#wcu-leaf)" />
          <path d="M28 50V12" stroke="#14532d" strokeOpacity="0.35" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
}

/* ---------------- Card 5: Print bill ---------------- */

const receipt = {
  no: "#INV/26-27/002",
  items: [
    { name: "Milk", qty: 1, amount: "40.00" },
    { name: "Bread", qty: 2, amount: "60.00" },
  ],
  total: "100.00",
};

function PrintArt() {
  return (
    <ShopBackdrop>
      {/* Counter top */}
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-b from-amber-700/60 to-amber-900/70" />
      <Sparks className="top-5 right-12 text-white" style={delay(1500)} />
      <span className="absolute bottom-3 left-1/2 h-6 w-64 -translate-x-1/2 rounded-[50%] bg-black/45 blur-md" />

      <div className="absolute bottom-6 left-1/2 w-60 -translate-x-1/2">
        {/* Receipt feeds up out of the slot, holds, then resets */}
        <div className="relative mx-auto h-44 w-40 overflow-hidden">
          <div className="absolute inset-x-0 bottom-0 bg-linear-to-b from-zinc-50 via-white to-zinc-100 px-3 pt-4 pb-3 font-mono text-[10px] text-zinc-700 shadow-lg motion-safe:in-view:animate-receipt-feed [mask:conic-gradient(from_135deg_at_top,#0000,#000_1deg_89deg,#0000_90deg)_50%/10px_100%]">
            <p className="text-center font-heading text-base font-bold text-zinc-900">Bill</p>
            <p className="text-center">{receipt.no}</p>
            <div className="mt-2 grid grid-cols-[1fr_auto_auto] gap-x-3 gap-y-0.5">
              <span className="font-semibold">Item</span>
              <span className="font-semibold">Qty</span>
              <span className="text-right font-semibold">Amount</span>
              {receipt.items.map((item) => (
                <span key={item.name} className="contents">
                  <span>{item.name}</span>
                  <span className="text-center">{item.qty}</span>
                  <span className="text-right">₹{item.amount}</span>
                </span>
              ))}
            </div>
            <div className="mt-2 flex justify-between border-t border-dashed border-zinc-300 pt-1.5 text-xs font-bold text-zinc-900">
              <span>Total</span>
              <span>₹{receipt.total}</span>
            </div>
          </div>
        </div>

        {/* Printer body: lit top edge, recessed front panel, thick base */}
        <div className="relative -mt-3 h-24 rounded-t-[1.75rem] rounded-b-xl bg-linear-to-b from-zinc-500 via-zinc-800 to-zinc-950 shadow-[inset_0_2px_0_rgba(255,255,255,0.3),inset_0_-6px_10px_rgba(0,0,0,0.5),0_8px_0_#09090b,0_28px_30px_-6px_rgba(0,0,0,0.6)]">
          <span className="absolute inset-x-6 top-3 h-3 rounded-full bg-white/10 blur-sm" />
          <span className="absolute inset-x-8 top-1.5 h-2.5 rounded-full bg-black shadow-[inset_0_2px_2px_rgba(0,0,0,0.9),0_1px_0_rgba(255,255,255,0.2)]" />
          <span className="absolute inset-x-4 top-10 bottom-3 rounded-lg bg-linear-to-b from-zinc-800 to-zinc-900 shadow-[inset_0_1px_0_rgba(255,255,255,0.1),inset_0_-1px_2px_rgba(0,0,0,0.6)]" />
          <span className="absolute top-12 left-6 h-5 w-3 rounded bg-linear-to-b from-zinc-500 to-zinc-700 shadow-[0_2px_0_#18181b]" />
          <span className="absolute bottom-5 left-1/2 h-1.5 w-7 -translate-x-1/2 rounded-full bg-sky-400 shadow-[0_0_10px_2px_rgba(56,189,248,0.7)] motion-safe:in-view:animate-blink" />
        </div>
      </div>
    </ShopBackdrop>
  );
}

/* ---------------- Card 6: Data secure ---------------- */

function SecureArt() {
  return (
    <div aria-hidden="true" className="relative mx-auto mt-auto h-48 w-64">
      <FloorShadow className="bottom-0 left-4 h-6 w-60" />

      {/* Small puffy cloud with uploads rising */}
      <svg className="absolute top-1 left-[120px] h-14 w-28 drop-shadow-[0_6px_8px_rgba(194,65,12,0.25)]" viewBox="0 0 192 96">
        <defs>
          <radialGradient id="wcu-cloud" cx="0.35" cy="0.25" r="0.9">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.55" stopColor="#ffedd5" />
            <stop offset="1" stopColor="#fdba74" />
          </radialGradient>
        </defs>
        <path d="M48 92a32 32 0 01-4-63.7A44 44 0 01128 22a36 36 0 0136 70z" fill="url(#wcu-cloud)" />
      </svg>
      {[
        { left: 150, size: "h-4 w-4", wait: 0 },
        { left: 166, size: "h-5 w-5", wait: 500 },
        { left: 186, size: "h-4 w-4", wait: 1000 },
      ].map((a) => (
        <svg
          key={a.left}
          className={`absolute top-5 text-primary drop-shadow-[0_2px_0_#9a3412] motion-safe:in-view:animate-rise ${a.size}`}
          style={{ left: a.left, ...delay(a.wait) }}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={3.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 20V5M6 11l6-6 6 6" />
        </svg>
      ))}

      {/* Server stack: 3D blocks with blinking lights */}
      {[0, 1, 2].map((row) => (
        <Box3D
          key={row}
          w={146}
          h={34}
          d={14}
          className="left-16"
          style={{ bottom: 10 + row * 38 }}
          front="linear-gradient(180deg,#fb923c,#ea580c)"
          top="linear-gradient(90deg,#ffedd5,#fdba74)"
          side="linear-gradient(180deg,#c2410c,#9a3412)"
        >
          <span className="absolute inset-x-0 top-0 h-px bg-white/50" />
          <span className="absolute top-1/2 left-3 h-1.5 w-14 -translate-y-1/2 rounded-full bg-orange-900/30 shadow-[0_1px_0_rgba(255,255,255,0.35)]" />
          <span className="absolute top-1/2 right-3 flex -translate-y-1/2 gap-1.5">
            {[0, 1, 2].map((led) => (
              <span
                key={led}
                className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_6px_1px_rgba(52,211,153,0.8)] motion-safe:in-view:animate-blink"
                style={delay(row * 270 + led * 180)}
              />
            ))}
          </span> 
        </Box3D>
      ))}

      {/* Shield with lock: extruded back layer + shaded halves */}
      <svg
        className="absolute bottom-2 left-2 h-28 w-24 drop-shadow-[0_14px_12px_rgba(124,45,18,0.4)] motion-safe:in-view:animate-float"
        style={delay(200)}
        viewBox="0 0 100 116"
      >
        <defs>
          <linearGradient id="wcu-shield" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fdba74" />
            <stop offset="0.45" stopColor="#f97316" />
            <stop offset="1" stopColor="#c2410c" />
          </linearGradient>
          <linearGradient id="wcu-lock" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#e4e4e7" />
          </linearGradient>
        </defs>
        <path d="M52 10l40 14v30c0 28-17 48-40 60C29 102 12 82 12 54V24z" fill="#9a3412" />
        <path d="M48 4l40 14v30c0 28-17 48-40 60C25 96 8 76 8 48V18z" fill="url(#wcu-shield)" stroke="#fff" strokeWidth="5" strokeLinejoin="round" />
        <path d="M48 13L17 24v24c0 21 12 38 31 49z" fill="#fff" fillOpacity="0.18" />
        <path d="M40 52v-6a8 8 0 0116 0v6" fill="none" stroke="#fff" strokeWidth="5" />
        <rect x="34" y="55" width="28" height="22" rx="4" fill="#d4d4d8" />
        <rect x="34" y="52" width="28" height="22" rx="4" fill="url(#wcu-lock)" />
        <circle cx="48" cy="62" r="3" fill="#c2410c" />
        <path d="M48 64v5" stroke="#c2410c" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    </div>
  );
}

/* ---------------- Section ---------------- */

export default function WhyChooseUs() {
  const cards: ReactNode[] = [
    /* 1. GST bill */
    <article key="gst" className={`${cardClass} p-7`}>
      <GstArt />
      <div className="mt-auto flex items-center gap-4 pt-4">
        <svg className="h-11 w-11 shrink-0 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 2h12v20l-3-2-3 2-3-2-3 2V2z" />
          <path d="M9 7h6M9 11h6M9 15h3" />
        </svg>
        <div>
          <h3 className="text-2xl font-bold text-zinc-900">GST Billing Ready</h3>
          <p className="mt-1 text-xs font-semibold tracking-[0.2em] text-zinc-500 uppercase">GST &amp; NON-GST Bills</p>
        </div>
      </div>
    </article>,

    /* 2. WhatsApp bill */
    <article key="whatsapp" className={cardClass}>
      {/* The art fills the card, so the title is for screen readers only */}
      <h3 className="sr-only">WhatsApp Bill</h3>
      <p className="sr-only">Send the full GST bill to your customer on WhatsApp.</p>
      <WhatsAppArt />
    </article>,

    /* 3. SMS bill */
    <article key="sms" className={`${cardClass} p-7`}>
      <IconTile className="bg-orange-100 text-primary">
        <svg className="h-9 w-9" viewBox="0 0 36 36" fill="none">
          <path d="M5 6h26a2 2 0 012 2v16a2 2 0 01-2 2H15l-7 6v-6H5a2 2 0 01-2-2V8a2 2 0 012-2z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          <text x="18" y="19.5" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="currentColor" fontFamily="system-ui, sans-serif">SMS</text>
        </svg>
      </IconTile>
      <h3 className="mt-6 text-2xl font-bold text-zinc-900">SMS Bill</h3>
      <p className="mt-2 max-w-[15rem] leading-relaxed text-zinc-600">Text the bill to any phone number via quick SMS.</p>
      <SmsArt />
    </article>,

    /* 4. Saved Product List */
    <article key="products" className={`${cardClass} p-7`}>
      <IconTile className="bg-orange-100 text-primary">
        <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 8l-9-5-9 5v8l9 5 9-5z" />
          <path d="M3 8l9 5 9-5M12 13v8M7.5 5.5l9 5" />
        </svg>
      </IconTile>
      <h3 className="mt-5 text-2xl font-bold text-zinc-900">Saved Product List</h3>
      <p className="mt-2 leading-relaxed text-zinc-600">
        Add your items once, then tap them while billing — zero retyping.
      </p>
      <ProductsArt />
    </article>,

    /* 5. Print bill (video) */
    <article key="print" className={cardClass}>
      <AutoplayVideo
        src={videos.print}
        label="Printing a bill at the shop counter"
        fallback={<PrintArt />}
        className="flex flex-1 flex-col overflow-hidden"
      />
    </article>,

    /* 6. Data protected */
    <article key="secure" className={`${cardClass} p-7`}>
      <IconTile className="bg-orange-100 text-primary">
        <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2l8 3v6c0 5-3.4 9.3-8 11-4.6-1.7-8-6-8-11V5z" />
          <rect x="9" y="11" width="6" height="5" rx="1" />
          <path d="M10 11V9.5a2 2 0 014 0V11" />
        </svg>
      </IconTile>
      <h3 className="mt-5 text-2xl font-bold text-zinc-900">Data protected</h3>
      <p className="mt-1 text-xs font-semibold tracking-[0.2em] text-zinc-500 uppercase">ENCRYPTED & BACKED UP</p>
      <SecureArt />
    </article>,
  ];

  return (
    <section
      id="why-choose-us"
      className="relative overflow-hidden bg-white py-20 lg:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-4">
        {/* Heading */}
        <Reveal className="mx-auto max-w-5xl text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-zinc-500 uppercase">Why choose us</p>
          <h2 className="mt-6 text-3xl font-bold tracking-tight text-balance text-zinc-900 sm:text-5xl">
            Why Shop Owners Trust{" "}
            <Highlight>{siteConfig.name}</Highlight>
          </h2>
          <p className="mt-6 text-lg text-zinc-600">
            Use BillTrack GST Invoice Billing App to bill, send on WhatsApp, by SMS or print — with all data safe.
          </p>
        </Reveal>

        {/* Cards */}
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, i) => (
            <li key={i}>
              <Reveal className="h-full" delay={(i % 3) * 120}>
                {card}
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
