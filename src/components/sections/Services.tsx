'use client';

import { useState } from 'react';
import {
  ArrowUpRight,
  Building,
  Clock,
  Factory,
  GraduationCap,
  HardHat,
  Hotel,
  House,
  Landmark,
  Medal,
  PartyPopper,
  Store,
  Truck,
  UserRound,
  Users,
  type LucideIcon,
} from 'lucide-react';
import type { Dict, ServiceCategory } from '@/i18n/dictionaries';
import { SELECT_SERVICE_EVENT } from '@/i18n/config';

const ICONS: Record<string, LucideIcon> = {
  industrial: Factory,
  corporate: Building,
  bank: Landmark,
  hotel: Hotel,
  mall: Store,
  residential: House,
  school: GraduationCap,
  construction: HardHat,
  general: Clock,
  events: PartyPopper,
  bouncers: Users,
  cashvan: Truck,
  women: UserRound,
  exservicemen: Medal,
};

type Tab = 'all' | ServiceCategory;
const TABS: Tab[] = ['all', 'business', 'community', 'events', 'special'];

export default function Services({ t }: { t: Dict['services'] }) {
  const [tab, setTab] = useState<Tab>('all');
  const items = tab === 'all' ? t.items : t.items.filter((s) => s.category === tab);

  // Spotlight that follows the pointer across each card.
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const card = (e.target as HTMLElement).closest<HTMLElement>('.svc');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--x', `${e.clientX - rect.left}px`);
    card.style.setProperty('--y', `${e.clientY - rect.top}px`);
  };

  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-head section-head--split" data-reveal>
          <div>
            <p className="eyebrow">{t.eyebrow}</p>
            <h2>{t.title}</h2>
          </div>
          <p className="section-head__intro">{t.intro}</p>
        </div>

        <div className="tabs" role="group" aria-label={t.eyebrow} data-reveal>
          {TABS.map((key) => {
            const count = key === 'all' ? t.items.length : t.items.filter((s) => s.category === key).length;
            return (
              <button
                key={key}
                type="button"
                className="tab"
                aria-pressed={tab === key}
                onClick={() => setTab(key)}
              >
                {t.tabs[key]}
                <span className="tab__count">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="svc-grid" data-reveal onPointerMove={onPointerMove}>
          {items.map((s, i) => {
            const Icon = ICONS[s.id] ?? Clock;
            return (
              <article key={`${tab}-${s.id}`} className="svc" style={{ '--i': i } as React.CSSProperties}>
                <span className="svc__icon">
                  <Icon aria-hidden="true" />
                </span>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
                <a
                  href="#contact"
                  className="svc__cta"
                  onClick={() => window.dispatchEvent(new CustomEvent(SELECT_SERVICE_EVENT, { detail: s.id }))}
                >
                  {t.cta}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
