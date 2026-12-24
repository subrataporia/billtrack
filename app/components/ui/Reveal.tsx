"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/*
 * Fades its content up the first time it scrolls into view.
 * Sets data-visible="true" on itself, so children can start their own
 * animations at the same moment with the `in-view:` variant (see globals.css).
 */
export default function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number; // ms
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-visible={visible}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:data-[visible=false]:translate-y-8 motion-safe:data-[visible=false]:opacity-0 ${className}`}
    >
      {children}
    </div>
  );
}
