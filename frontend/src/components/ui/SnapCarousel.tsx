import type { ReactNode } from "react";

interface SnapCarouselProps {
  /** Accessible name for the horizontal scroller, e.g. "Hospital departments". */
  label: string;
  /** Extra classes for the wrapping region (spacing only). */
  className?: string;
  /** Card items, each expected to be an `<li>` with its own width and `snap-start`. */
  children: ReactNode;
}

/**
 * Native horizontal scroller for mobile card rows.
 *
 * Uses overflow scrolling + scroll snapping only: no carousel dependency, no
 * timers and no animation. It bleeds to the screen edges with `-mx-gutter-md`
 * and restores the gutter as inner padding so the first card lines up with the
 * section content, while the next card peeks in from the right.
 */
export function SnapCarousel({ label, className = "", children }: SnapCarouselProps) {
  return (
    <div role="region" aria-label={label} className={`md:hidden ${className}`.trim()}>
      <ul className="-mx-gutter-md flex snap-x snap-mandatory gap-gutter-md overflow-x-auto overscroll-x-contain scroll-px-gutter-md px-gutter-md py-1 no-scrollbar">
        {children}
      </ul>
    </div>
  );
}
