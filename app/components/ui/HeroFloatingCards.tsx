import type { CSSProperties, ReactNode } from "react";
import FakeQr from "@/app/components/ui/FakeQr";

/*
 * Three cards floating around the hero phones: the bill as a WhatsApp message,
 * as an SMS, and a UPI "Scan & pay" QR. Each pops in on load (`pop`), then
 * bobs on its own rhythm (`float`), slightly tilted. Decorative only: the
 * hero text already says the same thing, so screen readers skip it.
 * Position: absolute inside the phones wrapper (which must be `relative`).
 */

const bill = { customer: "Rahul", store: "Demo Store", no: "INV-1024", amount: "₹840" };

function FloatingCard({
  className,
  popDelay,
  floatDuration,
  floatDelay,
  tilt,
  children,
}: {
  className: string; // position + width
  popDelay: number; // s
  floatDuration: number; // s
  floatDelay: number; // s
  tilt: string; // rotate-* class
  children: ReactNode;
}) {
  // Three wrappers so the pop-in, the float and the tilt don't fight over `transform`
  return (
    <div className={`absolute z-20 motion-safe:animate-pop ${className}`} style={{ animationDelay: `${popDelay}s` }}>
      <div
        className="motion-safe:animate-float"
        style={{ animationDuration: `${floatDuration}s`, animationDelay: `${floatDelay}s` } as CSSProperties}
      >
        <div
          className={`rounded-2xl border border-zinc-200/80 bg-white p-2.5 shadow-[0_20px_45px_-12px_rgb(24_24_27/0.3)] sm:p-3.5 ${tilt}`}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

function CardHeader({ badge, badgeClass, title }: { badge: ReactNode; badgeClass: string; title: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className={`flex h-5 shrink-0 items-center justify-center rounded-md px-1.5 text-[9px] font-bold text-white sm:h-6 sm:text-[10px] ${badgeClass}`}>
        {badge}
      </span>
      <span className="font-heading text-[11px] font-semibold text-zinc-900 sm:text-sm">{title}</span>
    </div>
  );
}

export default function HeroFloatingCards() {
  return (
    // data-visible starts the QR scan line (in-view: variant) without a <Reveal>
    <div aria-hidden="true" data-visible="true">
      {/* WhatsApp bill: left, middle */}
      <FloatingCard
        className="top-[30%] -left-6 w-40 sm:-left-20 sm:w-52 lg:top-[44%] lg:-left-16 lg:w-56 xl:-left-28 wide:-left-36"
        popDelay={0.5}
        floatDuration={5}
        floatDelay={0}
        tilt="-rotate-3"
      >
        <CardHeader
          badgeClass="bg-[#25D366]"
          title="WhatsApp bill"
          badge={
            <svg className="h-3 w-3 sm:h-3.5 sm:w-3.5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 3a9 9 0 00-7.8 13.5L3 21l4.6-1.2A9 9 0 1012 3z" />
            </svg>
          }
        />
        <div className="mt-2 rounded-xl rounded-tl-sm bg-[#dcf8c6] px-2.5 py-2 text-[10px] leading-snug text-zinc-800 sm:text-xs">
          <p>
            Hi <b>{bill.customer}</b>, your bill from <b>{bill.store}</b> is ready.
          </p>
          <p className="mt-1">
            Bill no: {bill.no} · Amount: <b>{bill.amount}</b>
          </p>
          <p className="mt-1 font-medium text-[#027eb5] underline underline-offset-2">View bill (PDF)</p>
          <p className="mt-0.5 text-right text-[9px] text-zinc-500 sm:text-[10px]">
            9:41 <span className="text-[#53bdeb]">✓✓</span>
          </p>
        </div>
      </FloatingCard>

      {/* SMS bill: top right */}
      <FloatingCard
        className="top-2 -right-5 w-40 sm:-right-14 sm:w-52 lg:-top-4 lg:-right-3 lg:w-56 xl:-right-3 wide:-right-20"
        popDelay={0.75}
        floatDuration={6}
        floatDelay={0.8}
        tilt="rotate-3"
      >
        <CardHeader badgeClass="bg-primary" title="SMS bill" badge="SMS" />
        <div className="mt-2 rounded-xl rounded-tl-sm bg-zinc-100 px-2.5 py-2 text-[10px] leading-snug text-zinc-700 sm:text-xs">
          {bill.store}: Bill {bill.no} of {bill.amount}. View: <span className="text-primary">billtrack.co.in/b/1024</span>
        </div>
      </FloatingCard>

      {/* Scan & pay: bottom right */}
      <FloatingCard
        className="-right-5 bottom-4 w-28 sm:-right-14 sm:w-36 lg:-right-3 lg:bottom-8 lg:w-40 xl:-right-10 wide:-right-20"
        popDelay={1}
        floatDuration={5.5}
        floatDelay={1.6}
        tilt="-rotate-2"
      >
        <p className="text-center font-heading text-[11px] font-semibold text-zinc-900 sm:text-sm">Scan &amp; pay</p>
        <div className="relative mx-auto mt-2 aspect-square w-[72%]">
          <FakeQr className="h-full w-full text-zinc-900" />
          <span className="absolute inset-x-[-4px] top-1/2 h-0.5 rounded-full bg-emerald-500 shadow-[0_0_8px_2px_rgba(16,185,129,0.5)] motion-safe:in-view:animate-qr-scan" />
        </div>
        <p className="mt-2 text-center font-heading text-sm font-bold text-zinc-900 sm:text-base">{bill.amount}</p>
        <p className="mt-0.5 text-center text-[9px] text-zinc-500 sm:text-[11px]">UPI · demostore@upi</p>
      </FloatingCard>
    </div>
  );
}
