'use client';

import { useEffect } from 'react';

/**
 * Adds `is-in` to every `[data-reveal]` element once it scrolls into view.
 * The hidden starting state only applies when JS is running (`html.js`), so
 * content is always visible without JavaScript.
 */
export default function Reveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0 }
    );

    document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}
