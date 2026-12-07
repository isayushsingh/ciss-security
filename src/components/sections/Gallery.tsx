'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { Dict } from '@/i18n/dictionaries';
import { lockScroll } from '@/components/ui/scrollLock';

// Same order as `gallery.captions` in the dictionaries.
const PHOTOS = [
  { src: '/gallery/19.png', w: 2048, h: 2048 },
  { src: '/gallery/2.png', w: 1124, h: 756 },
  { src: '/gallery/5.png', w: 1344, h: 756 },
  { src: '/gallery/11.png', w: 2462, h: 1536 },
  { src: '/gallery/9.png', w: 1365, h: 768 },
  { src: '/gallery/6.png', w: 1344, h: 756 },
  { src: '/gallery/16.png', w: 2071, h: 1536 },
  { src: '/gallery/12.png', w: 2362, h: 1536 },
  { src: '/gallery/7.png', w: 1344, h: 756 },
  { src: '/gallery/14.png', w: 2066, h: 1536 },
  { src: '/gallery/17.png', w: 1536, h: 2396 },
  { src: '/gallery/3.png', w: 1344, h: 756 },
];

export default function Gallery({ t }: { t: Dict['gallery'] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, startX: 0, startScroll: 0, moved: false });
  const [edges, setEdges] = useState({ start: true, end: false });
  const [index, setIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);
  const touchX = useRef<number | null>(null);

  const count = PHOTOS.length;

  const updateProgress = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const p = max > 0 ? el.scrollLeft / max : 0;
    if (barRef.current) barRef.current.style.transform = `scaleX(${Math.max(p, 0.08)})`;
    setEdges({ start: el.scrollLeft < 4, end: el.scrollLeft > max - 4 });
  }, []);

  useEffect(() => {
    updateProgress();
    window.addEventListener('resize', updateProgress);
    return () => window.removeEventListener('resize', updateProgress);
  }, [updateProgress]);

  const page = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' });
  };

  // Click-and-drag scrolling for mouse users (touch scrolls natively).
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !trackRef.current) return;
    drag.current = { active: true, startX: e.clientX, startScroll: trackRef.current.scrollLeft, moved: false };
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d.active || !trackRef.current) return;
    const dx = e.clientX - d.startX;
    if (Math.abs(dx) > 5 && !d.moved) {
      d.moved = true;
      trackRef.current.classList.add('is-dragging');
    }
    if (d.moved) trackRef.current.scrollLeft = d.startScroll - dx;
  };
  const endDrag = () => {
    drag.current.active = false;
    trackRef.current?.classList.remove('is-dragging');
  };

  const openAt = (i: number, trigger: HTMLElement) => {
    if (drag.current.moved) return; // it was a drag, not a click
    lastTrigger.current = trigger;
    setIndex(i);
  };
  const close = useCallback(() => setIndex(null), []);
  const step = useCallback((dir: 1 | -1) => {
    setIndex((i) => (i === null ? i : (i + dir + count) % count));
  }, [count]);

  const isOpen = index !== null;

  useEffect(() => {
    if (!isOpen) return;
    const unlock = lockScroll();
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    const trigger = lastTrigger.current;
    return () => {
      unlock();
      window.removeEventListener('keydown', onKey);
      trigger?.focus({ preventScroll: true });
    };
  }, [isOpen, close, step]);

  return (
    <section id="gallery" className="section section--flush">
      <div className="container">
        <div className="section-head section-head--split" data-reveal>
          <div>
            <p className="eyebrow">{t.eyebrow}</p>
            <h2>{t.title}</h2>
          </div>
          <div className="gallery__head-right">
            <p className="section-head__intro">{t.intro}</p>
            <div className="gallery__controls">
              <button type="button" className="icon-btn" onClick={() => page(-1)} disabled={edges.start} aria-label={t.prev}>
                <ArrowLeft aria-hidden="true" />
              </button>
              <button type="button" className="icon-btn" onClick={() => page(1)} disabled={edges.end} aria-label={t.next}>
                <ArrowRight aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        className="gallery__track"
        data-reveal
        onScroll={updateProgress}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onDragStart={(e) => e.preventDefault()}
      >
        {PHOTOS.map((p, i) => (
          <figure key={p.src} className="shot" style={{ aspectRatio: `${p.w} / ${p.h}` }}>
            <button
              type="button"
              className="shot__btn"
              aria-label={`${t.open}: ${t.captions[i]}`}
              onClick={(e) => openAt(i, e.currentTarget)}
            >
              <Image src={p.src} alt={t.captions[i]} fill sizes="(max-width: 640px) 80vw, 560px" draggable={false} />
              <span className="shot__expand" aria-hidden="true">
                <Expand />
              </span>
            </button>
            <figcaption>
              <span className="shot__num">{String(i + 1).padStart(2, '0')}</span>
              {t.captions[i]}
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="container">
        <div className="gallery__bar" aria-hidden="true">
          <div ref={barRef} />
        </div>
      </div>

      {isOpen && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={t.captions[index]}
          onClick={close}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <button ref={closeRef} type="button" className="lightbox__close" onClick={close} aria-label={t.close}>
            <X aria-hidden="true" />
          </button>

          <button
            type="button"
            className="lightbox__nav lightbox__nav--prev"
            onClick={(e) => { e.stopPropagation(); step(-1); }}
            aria-label={t.prevPhoto}
          >
            <ChevronLeft aria-hidden="true" />
          </button>

          <figure className="lightbox__figure" onClick={(e) => e.stopPropagation()}>
            <Image
              key={PHOTOS[index].src}
              src={PHOTOS[index].src}
              alt={t.captions[index]}
              width={PHOTOS[index].w}
              height={PHOTOS[index].h}
              sizes="90vw"
            />
            <figcaption>
              <span>{t.captions[index]}</span>
              <span className="tabular">
                {index + 1} / {count}
              </span>
            </figcaption>
          </figure>

          <button
            type="button"
            className="lightbox__nav lightbox__nav--next"
            onClick={(e) => { e.stopPropagation(); step(1); }}
            aria-label={t.nextPhoto}
          >
            <ChevronRight aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
