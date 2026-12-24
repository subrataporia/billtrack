"use client";

import { useEffect, useRef, useState } from "react";
import { sectionLinks } from "@/app/lib/sections";
import SectionLink from "@/app/components/ui/SectionLink";

const links = [{ label: "Home", sectionId: "top" }, ...sectionLinks];

export default function NavMenu() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close on outside click or Escape key
  useEffect(() => {
    if (!open) return;

    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  // Bars of the hamburger icon; they fold into an X when open
  const bar =
    "absolute left-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full bg-current transition-all duration-300 ease-out motion-reduce:transition-none";

  return (
    <div ref={menuRef} className="relative">
      {/* Hamburger button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="nav-dropdown"
        className={`relative h-11 w-11 rounded-xl border transition-colors duration-300 ${
          open
            ? "border-primary bg-primary text-white shadow-lg shadow-primary/30"
            : "border-zinc-300 bg-white/80 text-zinc-800 backdrop-blur hover:border-primary hover:text-primary"
        }`}
      >
        <span aria-hidden="true" className={`${bar} ${open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-3.5"}`} />
        <span aria-hidden="true" className={`${bar} top-1/2 -translate-y-1/2 ${open ? "scale-x-0 opacity-0" : ""}`} />
        <span aria-hidden="true" className={`${bar} ${open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-3.5"}`} />
      </button>

      {/* Dropdown panel: stays mounted so it can animate out; inert while closed */}
      <nav
        id="nav-dropdown"
        aria-label="Main"
        inert={!open}
        className={`absolute right-0 z-50 mt-3 w-84 origin-top-right rounded-3xl border border-12 border-zinc-500/10 bg-white/80 p-3 shadow-[0_40px_90px_-10px_rgb(24_24_27/0.4),0_12px_30px_-6px_rgb(24_24_27/0.15)] backdrop-blur-xl transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          open ? "visible translate-y-0 scale-100 opacity-100" : "invisible -translate-y-2 scale-95 opacity-0"
        }`}
      >
        <ul>
          {links.map((link, i) => (
            <li
              key={link.sectionId}
              // Links slide in one after another when opening
              style={{ transitionDelay: open ? `${80 + i * 40}ms` : "0ms" }}
              className={`transition duration-300 ease-out motion-reduce:transition-none ${
                open ? "translate-x-0 opacity-100" : "translate-x-3 opacity-0"
              }`}
            >
              <SectionLink
                sectionId={link.sectionId}
                onClick={() => setOpen(false)}
                className="group flex items-center justify-between rounded-lg px-4 py-3 font-heading text-base font-semibold text-zinc-800 transition-colors hover:bg-primary/10 hover:text-primary focus-visible:bg-primary/10 focus-visible:text-primary focus-visible:outline-none"
              >
                {link.label}
                <svg
                  className="h-5 w-5 -translate-x-1 opacity-0 transition duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </SectionLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
