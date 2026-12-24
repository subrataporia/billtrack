"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, type MouseEvent, type ReactNode } from "react";

/*
 * Link to a section on the home page that smooth-scrolls to it without adding
 * "#id" to the URL. The href stays "/#id" so it still works without JS and
 * with ctrl/cmd-click (new tab). sectionId "top" scrolls to the top of the page.
 * From another page it goes to "/" first, then scrolls once the home page has
 * loaded (whichever SectionLink mounts there first finishes the scroll).
 */

const PENDING_KEY = "pending-section";

function scrollToSection(id: string) {
  const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  if (id === "top") {
    window.scrollTo({ top: 0, behavior });
    return true;
  }
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ behavior, block: "start" });
  return true;
}

export default function SectionLink({
  sectionId,
  className,
  onClick,
  children,
}: {
  sectionId: string;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}) {
  const router = useRouter();

  // Finish a scroll started from another page
  useEffect(() => {
    const pending = sessionStorage.getItem(PENDING_KEY);
    if (!pending) return;
    sessionStorage.removeItem(PENDING_KEY);
    requestAnimationFrame(() => scrollToSection(pending));
  }, []);

  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    // Let the browser handle new-tab / new-window clicks
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onClick?.();

    if (window.location.pathname === "/" && scrollToSection(sectionId)) return;

    // Not on the home page: go there, then scroll (the router already lands at the top)
    if (sectionId === "top") {
      router.push("/");
      return;
    }
    sessionStorage.setItem(PENDING_KEY, sectionId);
    router.push("/", { scroll: false });
  }

  return (
    <Link href={`/#${sectionId}`} onClick={handleClick} className={className}>
      {children}
    </Link>
  );
}
