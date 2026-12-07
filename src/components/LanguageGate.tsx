'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { Lang } from '@/i18n/dictionaries';
import { LANG_PATH, readStoredLang, storeLang } from '@/i18n/config';
import { lockScroll } from '@/components/ui/scrollLock';

const OPTIONS: { lang: Lang; glyph: string; name: string; hint: string }[] = [
  { lang: 'en', glyph: 'Aa', name: 'English', hint: 'Continue in English' },
  { lang: 'hi', glyph: 'अ', name: 'हिन्दी', hint: 'हिन्दी में जारी रखें' },
];

/** Bilingual language picker shown on a visitor's first visit. */
export default function LanguageGate({ lang }: { lang: Lang }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  // Only first-time visitors (no saved choice) see the picker.
  useEffect(() => {
    // Skip returning visitors and search-engine crawlers (an overlay on load can hurt rankings).
    if (readStoredLang() || /bot|crawl|spider|slurp|lighthouse|headless|preview/i.test(navigator.userAgent)) return;
    const timer = window.setTimeout(() => setOpen(true), 350);
    return () => window.clearTimeout(timer);
  }, []);

  const choose = (next: Lang) => {
    storeLang(next);
    setClosing(true);
    window.setTimeout(() => {
      setOpen(false);
      setClosing(false);
      if (next !== lang) router.push(LANG_PATH[next], { scroll: false });
    }, 220);
  };

  // Lock scroll, focus the current language, trap focus and support Escape.
  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    const unlock = lockScroll();
    dialog?.querySelector<HTMLButtonElement>(`[data-lang-option="${lang}"]`)?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        choose(lang);
        return;
      }
      if (e.key !== 'Tab' || !dialog) return;
      const buttons = Array.from(dialog.querySelectorAll<HTMLButtonElement>('button'));
      const first = buttons[0];
      const last = buttons[buttons.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      unlock();
      window.removeEventListener('keydown', onKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, lang]);

  if (!open) return null;

  return (
    <div className={`lang-gate${closing ? ' is-closing' : ''}`}>
      <div
        ref={dialogRef}
        className="lang-gate__card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="lang-gate-title"
      >
        <Image
          className="lang-gate__logo"
          src="/assets/logo.avif"
          alt="Civil Industrial Security Services"
          width={1063}
          height={392}
          priority
        />
        <p className="lang-gate__hello">
          <span lang="en">Welcome</span>
          <span aria-hidden="true">·</span>
          <span lang="hi">स्वागत है</span>
        </p>
        <h2 id="lang-gate-title" className="lang-gate__title">
          <span lang="en">Choose your language</span>
          <span lang="hi">अपनी भाषा चुनें</span>
        </h2>

        <div className="lang-gate__options">
          {OPTIONS.map((o) => (
            <button
              key={o.lang}
              type="button"
              lang={o.lang}
              data-lang-option={o.lang}
              className="lang-opt"
              onClick={() => choose(o.lang)}
            >
              <span className="lang-opt__glyph" aria-hidden="true">
                {o.glyph}
              </span>
              <span className="lang-opt__text">
                <span className="lang-opt__name">{o.name}</span>
                <span className="lang-opt__hint">{o.hint}</span>
              </span>
              <ArrowRight className="lang-opt__arrow" aria-hidden="true" />
            </button>
          ))}
        </div>

        <p className="lang-gate__note">
          <span lang="en">You can switch anytime from the top bar.</span>{' '}
          <span lang="hi">आप इसे कभी भी ऊपर से बदल सकते हैं।</span>
        </p>
      </div>
    </div>
  );
}
