import type { Dict } from '@/i18n/dictionaries';

export default function Process({ t }: { t: Dict['process'] }) {
  return (
    <section id="process" className="section">
      <div className="container">
        <div className="section-head section-head--center" data-reveal>
          <p className="eyebrow">{t.eyebrow}</p>
          <h2>{t.title}</h2>
        </div>

        <ol className="steps" data-reveal>
          {t.steps.map((step, i) => (
            <li key={step.title} className="step" style={{ '--i': i } as React.CSSProperties}>
              <span className="step__num">{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
