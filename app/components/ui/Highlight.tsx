import type { ReactNode } from "react";

/*
 * Orange words in a section heading, with a curved underline that draws
 * itself in. The drawing starts when the surrounding <Reveal> scrolls into
 * view (`in-view:` variant, keyframes `draw` in globals.css).
 */
export default function Highlight({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-block text-primary">
      {children}
      <svg
        aria-hidden="true"
        className="absolute -bottom-3 left-1/4 h-3 w-3/4 text-orange-300"
        viewBox="0 0 120 12"
        preserveAspectRatio="none"
      >
        <path
          d="M3 9C35 3 80 2 117 6"
          pathLength={1}
          strokeDasharray={1}
          fill="none"
          stroke="currentColor"
          strokeWidth={3.5}
          strokeLinecap="round"
          className="motion-safe:in-view:animate-draw"
          style={{ animationDelay: "500ms" }}
        />
      </svg>
    </span>
  );
}
