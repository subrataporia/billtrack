import type { CSSProperties, ReactNode } from "react";
import { siteConfig } from "@/app/lib/site";
import Reveal from "@/app/components/ui/Reveal";
import FakeQr from "@/app/components/ui/FakeQr";
import Highlight from "@/app/components/ui/Highlight";

/*
 * "How Bill-Track helps" section: three feature cards.
 * Each card fades up when scrolled into view (<Reveal>), then the mock UI
 * inside it animates. All motion is CSS (keyframes in globals.css) and is
 * switched off for users who prefer reduced motion.
 */

// Dummy bill shown in all three cards (same numbers everywhere)
const bill = {
  no: "INV/26-27/9",
  customer: "+91 98XXX XX137",
  items: [
    { name: "Basmati rice 5 kg", qty: 1, amount: "450.00" },
    { name: "Sunflower oil 1 L", qty: 2, amount: "360.00" },
    { name: "Toor dal 1 kg", qty: 1, amount: "160.00" },
    { name: "Tea 250 g", qty: 1, amount: "140.00" },
  ],
  subtotal: "1,110.00",
  gst: "55.50",
  total: "1,165.50",
};

const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

/* ---------------- Shared card text ---------------- */

function CardText({
  icon,
  title,
  children,
}: {
  icon: ReactNode;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="max-w-sm">
      <span className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-primary text-primary">
        {icon}
      </span>
      <h3 className="mt-5 text-xl font-semibold text-zinc-900 sm:text-2xl">{title}</h3>
      <p className="mt-3 leading-relaxed text-zinc-600">{children}</p>
    </div>
  );
}

const cardClass =
  "relative h-full overflow-hidden rounded-3xl border border-black/10 bg-white bg-linear-to-br from-white via-white to-primary/8 p-6 shadow-xl shadow-black/5 sm:p-8";

/* ---------------- Card 1: bill on your phone ---------------- */

function Chip({ children, className, style }: { children: ReactNode; className: string; style?: CSSProperties }) {
  return (
    <div
      className={`absolute z-10 flex items-center gap-2.5 rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm font-semibold whitespace-nowrap text-zinc-900 shadow-lg shadow-zinc-900/10 motion-safe:in-view:animate-float ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}

function PhoneMock() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-64 sm:w-72 lg:mr-6 lg:ml-auto">
      {/* Floating chips */}
      <Chip className="top-28 -left-4 sm:-left-28" style={delay(0)}>
        <span className="flex h-5 w-5 items-center justify-center rounded-md bg-emerald-100 text-emerald-600">
          <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </span>
        GST &amp; non-GST bills
      </Chip>
      <Chip className="top-60 -left-2 sm:-left-20" style={delay(1200)}>
        <svg className="h-5 w-5 text-zinc-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" d="M2 8.5a15 15 0 0120 0M5.5 12a10 10 0 0113 0M9 15.5a5 5 0 016 0M3 3l18 18" />
        </svg>
        Works offline
        {/* Switch flips on after the card appears */}
        <span
          className="relative ml-1 inline-flex h-5 w-9 rounded-full bg-primary motion-safe:in-view:animate-toggle-track"
          style={delay(1400)}
        >
          <span
            className="absolute top-0.5 left-0.5 h-4 w-4 translate-x-4 rounded-full bg-white shadow motion-safe:in-view:animate-toggle-knob"
            style={delay(1400)}
          />
        </span>
      </Chip>

      {/* Phone (bottom cut off by the card) */}
      <div className="rounded-t-[2.5rem] border-[7px] border-b-0 border-zinc-900 bg-white px-5 pt-4 pb-6">
        <div className="flex items-center justify-between text-xs font-semibold text-zinc-900">
          <span>9:41</span>
          <span className="h-2.5 w-10 rounded-full bg-zinc-300" />
        </div>

        <p className="mt-5 text-xl font-bold text-zinc-900">New bill</p>
        <p className="text-xs text-zinc-500">Customer · Items</p>

        {/* Customer */}
        <div
          className="mt-4 flex items-center gap-3 rounded-xl border border-zinc-200 p-3 motion-safe:in-view:animate-row-in"
          style={delay(500)}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-200 text-zinc-500">
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 12a5 5 0 100-10 5 5 0 000 10zm0 2c-4.4 0-8 2.2-8 5v1h16v-1c0-2.8-3.6-5-8-5z" />
            </svg>
          </span>
          <span className="text-sm font-medium text-zinc-800">{bill.customer}</span>
        </div>

        {/* Items, added one by one */}
        <ul className="mt-2">
          {bill.items.map((item, i) => (
            <li
              key={item.name}
              className="flex items-center gap-3 border-b border-zinc-100 py-2.5 motion-safe:in-view:animate-row-in"
              style={delay(800 + i * 300)}
            >
              <span className="h-7 w-7 shrink-0 rounded-lg bg-zinc-100" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13px] font-medium text-zinc-900">{item.name}</span>
                <span className="block text-[11px] text-zinc-500">Qty {item.qty}</span>
              </span>
              <span className="text-[13px] font-semibold text-zinc-900">₹{item.amount}</span>
            </li>
          ))}
        </ul>

        {/* Total */}
        <div
          className="mt-3 flex items-center justify-between motion-safe:in-view:animate-row-in"
          style={delay(800 + bill.items.length * 300)}
        >
          <span className="text-sm font-semibold text-zinc-900">Total incl. GST</span>
          <span className="text-base font-bold text-zinc-900">₹{bill.total}</span>
        </div>

        {/* Button with a light sweep */}
        <div
          className="relative mt-4 overflow-hidden rounded-xl bg-primary py-3 text-center text-sm font-semibold text-white before:absolute before:inset-y-0 before:left-0 before:w-1/4 before:-translate-x-[120%] before:bg-white/25 motion-safe:in-view:animate-row-in motion-safe:in-view:before:animate-shine"
          style={delay(1100 + bill.items.length * 300)}
        >
          Save &amp; send bill
        </div>
      </div>
    </div>
  );
}

/* ---------------- Card 2: send by SMS / WhatsApp ---------------- */

function DoubleTick({ className = "" }: { className?: string }) {
  return (
    <svg className={`h-3.5 w-4 ${className}`} viewBox="0 0 18 12" fill="none" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M1 6.5l3.5 3.5L11 2.5M7.5 10l1 0L17 2.5" />
    </svg>
  );
}

function MessagesMock() {
  return (
    <div aria-hidden="true" className="flex w-full flex-col gap-3 sm:w-60 sm:shrink-0">
      {/* WhatsApp */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-3.5 shadow-lg shadow-zinc-900/5 motion-safe:in-view:animate-msg-first">
        <div className="flex items-center gap-2 text-sm font-semibold text-zinc-900">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#25d366] text-white">
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm5.3 13.9c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.4.6-.3.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.7-.1l1.9.9c.3.1.5.2.5.3.1.1.1.6-.1 1.3z" />
            </svg>
          </span>
          WhatsApp
        </div>
        <div className="mt-3 rounded-xl bg-[#e7f8ee] p-2.5">
          <div className="flex items-center gap-2.5 rounded-lg bg-white p-2">
            <span className="flex h-8 w-7 items-center justify-center rounded bg-red-500 text-[9px] font-bold text-white">
              PDF
            </span>
            <span className="min-w-0">
              <span className="block truncate text-xs font-semibold text-zinc-900">{bill.no}.pdf</span>
              <span className="block text-[11px] text-zinc-500">₹{bill.total} · 1 page</span>
            </span>
          </div>
        </div>
        <p className="mt-2 flex items-center gap-1 text-[11px] text-zinc-500">
          Sent · 10:24
          <DoubleTick className="text-sky-400 motion-safe:in-view:animate-tick-read" />
        </p>
      </div>

      {/* SMS */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-3.5 shadow-lg shadow-zinc-900/5 motion-safe:in-view:animate-msg-second">
        <div className="flex items-center gap-2 text-sm font-semibold text-zinc-900">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-900 text-white">
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path strokeLinejoin="round" d="M4 4h16v12H9l-5 4V4z" />
            </svg>
          </span>
          SMS
        </div>
        <div className="mt-3 rounded-xl bg-zinc-100 p-2.5 text-xs leading-relaxed text-zinc-800">
          Your bill <span className="font-semibold">{bill.no}</span> for{" "}
          <span className="font-semibold">₹{bill.total}</span> is ready. Thank you for shopping with us!
        </div>
        <p className="mt-2 text-[11px] text-zinc-500">Delivered · 10:24</p>
      </div>
    </div>
  );
}

/* ---------------- Card 3: print on a POS printer ---------------- */

function ReceiptRow({ label, value, bold = false }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className={`flex justify-between ${bold ? "text-xs font-bold text-zinc-900" : "text-[10px] text-zinc-600"}`}>
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}

function ReceiptMock() {
  return (
    <div aria-hidden="true" className="w-full sm:w-52 sm:shrink-0">
      {/* Printer slot */}
      <div className="relative z-10 h-3.5 rounded-full bg-zinc-900 shadow-md" />

      {/* Paper comes out from under the slot */}
      <div className="-mt-1.5 overflow-hidden px-2 pb-2 drop-shadow-md">
        <div className="bg-white px-4 pt-5 pb-7 font-mono motion-safe:in-view:animate-receipt-print [mask:conic-gradient(from_-45deg_at_bottom,#0000,#000_1deg_89deg,#0000_90deg)_50%/12px_100%]">
          <p className="text-center text-xs font-bold text-zinc-900">SHREE KIRANA STORE</p>
          <p className="mt-0.5 text-center text-[10px] text-zinc-500">TAX INVOICE · {bill.no}</p>

          <div className="my-2.5 border-t border-dashed border-zinc-300" />
          {bill.items.slice(0, 3).map((item) => (
            <ReceiptRow key={item.name} label={item.name} value={item.amount} />
          ))}
          <ReceiptRow label="+1 more" value="140.00" />
          <div className="my-2.5 border-t border-dashed border-zinc-300" />
          <ReceiptRow label="GST" value={bill.gst} />
          <div className="mt-1">
            <ReceiptRow label="TOTAL" value={`₹${bill.total}`} bold />
          </div>

          {/* UPI QR with scan line */}
          <div className="relative mx-auto mt-3 h-20 w-20">
            <FakeQr className="h-full w-full text-zinc-900" />
            <span className="absolute inset-x-[-4px] top-1/2 h-0.5 rounded-full bg-emerald-500 shadow-[0_0_8px_2px_rgba(16,185,129,0.5)] motion-safe:in-view:animate-qr-scan" />
          </div>
          <p className="mt-1.5 text-center text-[10px] text-zinc-600">Scan to pay · UPI</p>
          <p className="mt-2 text-center text-[10px] font-semibold text-zinc-900">Thank you!</p>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Section ---------------- */

export default function About() {
  return (
    <section id="how-it-works" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4">
        {/* Heading */}
        <Reveal className="mx-auto max-w-5xl text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-zinc-500 uppercase">
            How {siteConfig.name} helps
          </p>
          <h2 className="mt-6 text-3xl font-bold tracking-tight text-balance text-zinc-900 sm:text-5xl">
            GST <Highlight>Billing App</Highlight> for Small Businesses
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-balance text-zinc-600">
            Make bills in one invoice app, share on WhatsApp or SMS — or print them at the counter.
          </p>
        </Reveal>

        {/* Cards */}
        <div className="mt-14 grid gap-3 lg:gap-5 rounded-4xl bg-gray-50 p-5 lg:grid-cols-2 lg:grid-rows-2">
          <Reveal className="h-full lg:row-span-2">
            <article className={`${cardClass} flex flex-col`}>
              <CardText
                title="Bill from your phone"
                icon={
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinejoin="round" d="M6 2h12v20l-3-2-3 2-3-2-3 2V2z" />
                    <path strokeLinecap="round" d="M9 7h6M9 11h6M9 15h3" />
                  </svg>
                }
              >
                Pick the customer and items — {siteConfig.name} adds GST and the final total for you.he total for you.
              </CardText>
              <div className="mt-12 -mb-6 flex flex-1 items-end sm:-mb-8">
                <PhoneMock />
              </div>
            </article>
          </Reveal>

          <Reveal className="h-full" delay={120}>
            <article className={`${cardClass} flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between`}>
              <CardText
                title="Share via WhatsApp or SMS"
                icon={
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinejoin="round" d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                  </svg>
                }
              >
                Your customer receives the bill on their phone right as you wrap the sale.
              </CardText>
              <MessagesMock />
            </article>
          </Reveal>

          <Reveal className="h-full" delay={240}>
            <article className={`${cardClass} flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between`}>
              <CardText
                title="Print with a POS printer"
                icon={
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinejoin="round" d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2" />
                    <path strokeLinejoin="round" d="M6 14h12v8H6z" />
                  </svg>
                }
              >
                Hand walk-in buyers a neat receipt, complete with a UPI QR for payment.
              </CardText>
              <ReceiptMock />
            </article>
          </Reveal>
        </div>

        {/* Download button */}
        <Reveal className="mt-12 text-center">
          <a
            href={siteConfig.appDownloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-lg bg-primary px-6 py-3.5 text-lg font-semibold text-white transition hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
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
