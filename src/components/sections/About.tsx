import Image from 'next/image';
import type { Dict } from '@/i18n/dictionaries';

export default function About({ t }: { t: Dict['about'] }) {
  return (
    <section id="about" className="section section--tint">
      <div className="container">
        <div className="about__head" data-reveal>
          <p className="eyebrow">{t.eyebrow}</p>
          <p className="about__statement">{t.statement}</p>
        </div>

        <div className="about__grid">
          <div className="about__media" data-reveal>
            <Image src="/gallery/13.png" alt={t.imageAlt} fill sizes="(max-width: 960px) 90vw, 760px" />
          </div>

          <div className="about__body" data-reveal>
            {t.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <div className="founder">
              <span className="founder__avatar" aria-hidden="true">
                SR
              </span>
              <span>
                <strong>{t.founderName}</strong>
                <small>{t.founderRole}</small>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
