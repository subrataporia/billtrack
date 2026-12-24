"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import NavMenu from "./NavMenu";
import { siteConfig } from "@/app/lib/site";

/*
 * Fixed top bar. Transparent over the hero; once the page is scrolled it gets
 * a blurred white background, a hairline border and a soft shadow.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll(); // page may load already scrolled (refresh, back button)
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Background on its own layer: a backdrop-blur on the header itself would
          stop the dropdown's own backdrop-blur (nested filters don't stack) */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 -z-10 border-b border-zinc-200/70 bg-white/70 shadow-[0_8px_30px_-12px_rgb(24_24_27/0.15)] backdrop-blur-xl transition-opacity duration-300 motion-reduce:transition-none ${
          scrolled ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        className={`mx-auto flex max-w-7xl flex-row items-center justify-between px-4 transition-[padding] duration-300 motion-reduce:transition-none ${
          scrolled ? "py-2.5" : "py-4"
        }`}
      >
        {/* Logo panel */}
        <Link href="/" className="flex items-center space-x-2">
          <Image src="/images/logo.png" alt="Logo" width={180} height={32} loading="eager" />
        </Link>
        <div className="flex items-start gap-3">
          {/* Download button: icon only on phones, with text from sm */}
          <a
            href={siteConfig.appDownloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Download App"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25 sm:px-5"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v12m0 0l-5-5m5 5l5-5" className="motion-safe:animate-arrow-drop" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 20h14" />
            </svg>
            <span className="hidden sm:inline">Download App</span>
          </a>
          {/* Navigation links */}
          <NavMenu />
        </div>
      </div>
    </header>
  );
}
