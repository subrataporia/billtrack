"use client";

import { useRef, useState, type MouseEvent } from "react";
import { legalLinks, type LegalDoc } from "@/app/lib/legal";

/*
 * Footer "Legal" links. Each opens the document in a modal (native <dialog>:
 * Esc, focus trap and an inert page come for free). Closes on Esc, the X
 * button or a click on the backdrop. The document text is loaded on first open.
 *
 * Layout: contents list on the left (md+), document on the right; the section
 * being read is highlighted in the list. On phones a "Jump to section" select
 * replaces the list. Section links scroll inside the modal, never touching the URL.
 * Page scroll is locked while open (html:has(dialog[open]) in globals.css).
 */

// Typography for the sanitised policy HTML
const contentClass = [
  "text-[15px] leading-relaxed text-zinc-600",
  "[&>:first-child]:mt-0",
  "[&_h2]:mt-10 [&_h2]:font-heading [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-zinc-900",
  "[&_h3]:mt-9 [&_h3]:scroll-mt-4 [&_h3]:font-heading [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-zinc-900",
  "[&_h4]:mt-6 [&_h4]:font-semibold [&_h4]:text-zinc-900",
  "[&_p]:mt-3",
  "[&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5",
  "[&_ol]:mt-3 [&_ol]:list-decimal [&_ol]:space-y-1.5 [&_ol]:pl-5",
  "[&_li]:pl-1 [&_li]:marker:text-primary",
  "[&_b]:font-semibold [&_b]:text-zinc-900 [&_strong]:font-semibold [&_strong]:text-zinc-900",
  "[&_a]:font-medium [&_a]:text-primary [&_a]:underline-offset-2 [&_a:hover]:underline",
].join(" ");

const scrollBehavior = (): ScrollBehavior =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

export default function LegalLinks({ linkClassName }: { linkClassName: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const tocRef = useRef<HTMLElement>(null);
  const requested = useRef<string | null>(null);
  const [label, setLabel] = useState("");
  const [doc, setDoc] = useState<LegalDoc | null>(null);
  const [failed, setFailed] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  async function open(link: (typeof legalLinks)[number]) {
    requested.current = link.slug;
    setLabel(link.label);
    setDoc(null);
    setFailed(false);
    setActiveId(null);
    bodyRef.current?.scrollTo({ top: 0 });
    tocRef.current?.scrollTo({ top: 0 });
    dialogRef.current?.showModal();
    try {
      const mod = await link.load();
      if (requested.current !== link.slug) return;
      setDoc(mod.default);
      setActiveId(mod.default.toc[0]?.id ?? null);
    } catch {
      if (requested.current === link.slug) setFailed(true);
    }
  }

  function close() {
    dialogRef.current?.close();
  }

  // Backdrop click: the click lands on the <dialog> itself, not its content
  function handleDialogClick(e: MouseEvent<HTMLDialogElement>) {
    if (e.target === e.currentTarget) close();
  }

  function scrollToSection(id: string) {
    const target = bodyRef.current?.querySelector<HTMLElement>(`#${CSS.escape(id)}`);
    target?.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
  }

  // Any "#legal-…" link inside the text: scroll inside the modal, keep the URL clean
  function handleBodyClick(e: MouseEvent<HTMLDivElement>) {
    const link = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link) return;
    e.preventDefault();
    scrollToSection(link.getAttribute("href")!.slice(1));
  }

  // Highlight the last heading that has scrolled past the top of the text,
  // and keep it visible in the contents list
  function handleBodyScroll() {
    const body = bodyRef.current;
    if (!body || !doc) return;
    const top = body.getBoundingClientRect().top + 80;
    let current = doc.toc[0]?.id ?? null;
    for (const { id } of doc.toc) {
      const heading = body.querySelector<HTMLElement>(`#${CSS.escape(id)}`);
      if (heading && heading.getBoundingClientRect().top <= top) current = id;
      else break;
    }
    // At the very bottom, the last sections may never reach the top: mark the last one
    if (body.scrollTop + body.clientHeight >= body.scrollHeight - 2) current = doc.toc.at(-1)?.id ?? current;
    if (current === activeId) return;
    setActiveId(current);

    const toc = tocRef.current;
    const item = toc?.querySelector<HTMLElement>(`[data-toc="${current}"]`);
    if (toc && item) {
      const itemTop = item.offsetTop - toc.offsetTop;
      if (itemTop < toc.scrollTop || itemTop + item.offsetHeight > toc.scrollTop + toc.clientHeight) {
        toc.scrollTo({ top: itemTop - toc.clientHeight / 3, behavior: scrollBehavior() });
      }
    }
  }

  const toc = doc?.toc ?? [];

  return (
    <>
      <ul className="mt-5 space-y-3.5">
        {legalLinks.map((link) => (
          <li key={link.slug}>
            <button
              type="button"
              onClick={() => open(link)}
              aria-haspopup="dialog"
              className={`cursor-pointer text-left ${linkClassName}`}
            >
              {link.label}
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClick={handleDialogClick}
        aria-labelledby="legal-title"
        className="m-auto h-[min(90dvh,860px)] max-h-none w-[min(94vw,1120px)] max-w-none overflow-hidden rounded-3xl bg-white p-0 shadow-[0_40px_100px_-20px_rgb(24_24_27/0.5)] transition-all transition-discrete duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] backdrop:bg-zinc-950/60 backdrop:backdrop-blur-sm backdrop:transition-all backdrop:transition-discrete backdrop:duration-300 not-open:translate-y-6 not-open:opacity-0 not-open:backdrop:opacity-0 starting:open:translate-y-6 starting:open:opacity-0 starting:open:backdrop:opacity-0 motion-reduce:transition-none motion-reduce:backdrop:transition-none"
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-zinc-200 px-6 py-5 sm:px-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">Legal</p>
              <h2 id="legal-title" className="mt-1.5 font-heading text-2xl font-bold text-zinc-900 sm:text-3xl">
                {doc?.title ?? label}
              </h2>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-zinc-200 text-zinc-600 transition hover:rotate-90 hover:border-primary hover:text-primary"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Phones: jump-to-section select instead of the sidebar */}
          {toc.length > 0 && (
            <div className="border-b border-zinc-200 px-6 py-3 md:hidden">
              <label className="sr-only" htmlFor="legal-jump">
                Jump to section
              </label>
              <select
                id="legal-jump"
                value={activeId ?? ""}
                onChange={(e) => scrollToSection(e.target.value)}
                className="w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3 py-2.5 text-sm font-medium text-zinc-800 focus:border-primary focus:outline-none"
              >
                {toc.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.text}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="flex min-h-0 flex-1">
            {/* Left: contents (md+) */}
            {toc.length > 0 && (
              <nav
                ref={tocRef}
                aria-label="Contents"
                className="hidden w-72 shrink-0 overflow-y-auto overscroll-contain border-r border-zinc-200 bg-zinc-50/80 px-4 py-6 md:block lg:w-80"
              >
                <p className="px-3 text-xs font-semibold tracking-[0.2em] text-zinc-500 uppercase">Contents</p>
                <ul className="mt-3 space-y-0.5">
                  {toc.map((item) => {
                    const active = item.id === activeId;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          data-toc={item.id}
                          onClick={() => scrollToSection(item.id)}
                          aria-current={active ? "true" : undefined}
                          className={`relative w-full cursor-pointer rounded-lg py-2 pr-3 pl-4 text-left text-sm leading-snug transition-colors ${
                            active
                              ? "bg-primary/10 font-semibold text-primary"
                              : "text-zinc-600 hover:bg-zinc-200/60 hover:text-zinc-900"
                          }`}
                        >
                          {/* Active marker */}
                          <span
                            aria-hidden="true"
                            className={`absolute top-2 bottom-2 left-1 w-0.5 rounded-full bg-primary transition-opacity ${active ? "opacity-100" : "opacity-0"}`}
                          />
                          {item.text}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            )}

            {/* Right: document */}
            <div
              ref={bodyRef}
              onClick={handleBodyClick}
              onScroll={handleBodyScroll}
              className="min-w-0 flex-1 overflow-y-auto overscroll-contain px-6 py-6 sm:px-10 sm:py-8"
            >
              {doc ? (
                // Static, sanitised content from app/lib/legal (no user input)
                <div className={`mx-auto max-w-3xl ${contentClass}`} dangerouslySetInnerHTML={{ __html: doc.html }} />
              ) : failed ? (
                <p className="text-zinc-600">Couldn&apos;t load this page. Please check your connection and try again.</p>
              ) : (
                <div aria-label="Loading" className="animate-pulse space-y-3">
                  {[100, 92, 96, 60, 0, 40, 100, 88, 94, 70].map((w, i) =>
                    w ? <div key={i} className="h-3.5 rounded-full bg-zinc-200" style={{ width: `${w}%` }} /> : <div key={i} className="h-4" />,
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
