import { Fragment } from 'react';
import Image from 'next/image';
import { ArrowRight, Check, ShieldCheck } from 'lucide-react';
import type { Dict } from '@/i18n/dictionaries';
import CountUp from '@/components/ui/CountUp';

type CSSVars = React.CSSProperties & Record<`--${string}`, string | number>;

function Words({ text, offset, className }: { text: string; offset: number; className?: string }) {
  return (
    <span className={className}>
      {text.split(' ').map((word, i) => (
        <Fragment key={i}>
          <span className="word">
            <span style={{ '--i': offset + i } as CSSVars}>{word}</span>
          </span>{' '}
        </Fragment>
      ))}
    </span>
  );
}

export default function Hero({ t }: { t: Dict['hero'] }) {
  const accentCount = t.titleAccent.split(' ').length;

  return (
    <section id="home" className="hero">
      <div className="hero__bg" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="pill hero__enter" style={{ '--d': '0ms' } as CSSVars}>
            <span className="live-dot" aria-hidden="true" />
            {t.badge}
          </p>

          <h1 className="hero__title">
            <Words text={t.titleAccent} offset={0} className="accent" />
            <Words text={t.titleRest} offset={accentCount} />
          </h1>

          <p className="hero__sub hero__enter" style={{ '--d': '450ms' } as CSSVars}>
            {t.sub}
          </p>

          <div className="hero__actions hero__enter" style={{ '--d': '550ms' } as CSSVars}>
            <a href="#contact" className="btn btn--dark btn--lg">
              {t.primary}
              <ArrowRight aria-hidden="true" />
            </a>
            <a href="#services" className="btn btn--ghost btn--lg">
              {t.secondary}
            </a>
          </div>

          <ul className="hero__trust hero__enter" style={{ '--d': '650ms' } as CSSVars}>
            {t.trust.map((item) => (
              <li key={item}>
                <Check aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__media hero__enter" style={{ '--d': '200ms' } as CSSVars}>
          <div className="hero__frame">
            <Image
              src="/gallery/18.png"
              alt={t.imageAlt}
              fill
              priority
              sizes="(max-width: 960px) 90vw, 520px"
            />
          </div>

          <div className="float-card float-card--top">
            <span className="live-dot" aria-hidden="true" />
            <span>
              <strong>{t.floatTop.title}</strong>
              <small>{t.floatTop.text}</small>
            </span>
          </div>

          <div className="float-card float-card--bottom">
            <span className="float-card__icon">
              <ShieldCheck aria-hidden="true" />
            </span>
            <span>
              <strong>{t.floatBottom.title}</strong>
              <small>{t.floatBottom.text}</small>
            </span>
          </div>
        </div>
      </div>

      <div className="container">
        <ul className="stats" data-reveal>
          {t.stats.map((s, i) => (
            <li key={s.label} className="stat" style={{ '--i': i } as CSSVars}>
              <span className="stat__value">
                <CountUp to={s.value} />
                <span className="stat__suffix">{s.suffix}</span>
              </span>
              <span className="stat__label">{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
