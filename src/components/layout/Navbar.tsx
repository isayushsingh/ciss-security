'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import type { Dict, Lang } from '@/i18n/dictionaries';
import { PHONE_DISPLAY, PHONE_HREF } from '@/i18n/config';
import LangLink from '@/components/ui/LangLink';
import { lockScroll } from '@/components/ui/scrollLock';

type Props = { t: Dict['nav']; lang: Lang };

export default function Navbar({ t, lang }: Props) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const progressRef = useRef<HTMLDivElement>(null);
  const other: Lang = lang === 'en' ? 'hi' : 'en';

  // Shrink header and update the reading-progress bar on scroll.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the link for the section currently in the middle of the viewport.
  useEffect(() => {
    const sections = t.links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [t.links]);

  // Mobile menu: lock page scroll, close on Escape or when resized to desktop.
  useEffect(() => {
    if (!open) return;
    const unlock = lockScroll();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const mq = window.matchMedia('(min-width: 961px)');
    const onChange = () => mq.matches && setOpen(false);
    window.addEventListener('keydown', onKey);
    mq.addEventListener('change', onChange);
    return () => {
      unlock();
      window.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onChange);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`nav${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="container nav__bar">
        <a href="#home" className="nav__logo" aria-label={t.home} onClick={close}>
          <Image src="/assets/logo.avif" alt="" width={1063} height={392} priority />
        </a>

        <nav className="nav__links" aria-label="Primary">
          {t.links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={active === l.id ? 'is-active' : undefined}
              aria-current={active === l.id ? 'location' : undefined}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <LangLink to={other} className="lang-switch" label={t.switchLabel}>
            {t.switchTo}
          </LangLink>
          <a href="#contact" className="btn btn--dark btn--sm nav__cta">
            {t.cta}
          </a>
          <button
            type="button"
            className="nav__toggle"
            aria-label={open ? t.closeMenu : t.openMenu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div className="nav__progress" ref={progressRef} aria-hidden="true" />

      <div id="mobile-menu" className="mobile-menu" inert={!open}>
        <nav className="mobile-menu__links" aria-label="Mobile">
          {t.links.map((l, i) => (
            <a key={l.id} href={`#${l.id}`} onClick={close} style={{ '--i': i } as React.CSSProperties}>
              <span>{l.label}</span>
              <ArrowRight aria-hidden="true" />
            </a>
          ))}
        </nav>
        <div className="mobile-menu__foot">
          <a href="#contact" className="btn btn--dark" onClick={close}>
            {t.cta}
          </a>
          <a href={PHONE_HREF} className="btn btn--ghost">
            {PHONE_DISPLAY}
          </a>
          <LangLink to={other} className="lang-switch lang-switch--lg" label={t.switchLabel} onNavigate={close}>
            {t.switchTo}
          </LangLink>
        </div>
      </div>
    </header>
  );
}
