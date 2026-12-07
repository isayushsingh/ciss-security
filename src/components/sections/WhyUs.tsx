import Image from 'next/image';
import type { Dict } from '@/i18n/dictionaries';

export default function WhyUs({ t }: { t: Dict['why'] }) {
  return (
    <section id="why-us" className="section section--dark">
      <div className="container why">
        <div className="why__media" data-reveal>
          <Image src="/gallery/19.png" alt={t.imageAlt} fill sizes="(max-width: 960px) 90vw, 540px" />
          <span className="why__tag">
            <span className="live-dot" aria-hidden="true" />
            {t.imageTag}
          </span>
        </div>

        <div className="why__content">
          <div className="section-head" data-reveal>
            <p className="eyebrow">{t.eyebrow}</p>
            <h2>{t.title}</h2>
          </div>
          <ol className="why__list">
            {t.items.map((item, i) => (
              <li key={item.title} className="why__item" data-reveal>
                <span className="why__num">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
