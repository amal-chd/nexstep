"use client";

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Ensures every route change lands at the top of the page.
 * Uses `behavior: 'instant'` so the global `scroll-behavior: smooth`
 * (used for in-page anchors) doesn't animate the reset and leave the
 * new page looking like it opened mid-scroll.
 */
export default function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}
