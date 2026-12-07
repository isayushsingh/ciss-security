import { Plus } from 'lucide-react';
import type { Dict } from '@/i18n/dictionaries';

export default function Faq({ t }: { t: Dict['faq'] }) {
  return (
    <section id="faq" className="section">
      <div className="container faq">
        <div className="section-head" data-reveal>
          <p className="eyebrow">{t.eyebrow}</p>
          <h2>{t.title}</h2>
        </div>

        <div className="faq__list" data-reveal>
          {t.items.map((item, i) => (
            <details key={item.q} className="faq__item" open={i === 0}>
              <summary>
                <h3>{item.q}</h3>
                <span className="faq__icon" aria-hidden="true">
                  <Plus />
                </span>
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
