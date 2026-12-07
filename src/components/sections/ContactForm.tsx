'use client';

import { useEffect, useState } from 'react';
import { CheckCircle2, ChevronDown, Mail } from 'lucide-react';
import type { Dict } from '@/i18n/dictionaries';
import { INQUIRY_EMAIL, SELECT_SERVICE_EVENT, whatsappHref } from '@/i18n/config';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';

type Props = {
  t: Dict['contact']['form'];
  services: { id: string; title: string }[];
};

export default function ContactForm({ t, services }: Props) {
  const [service, setService] = useState('');
  const [sent, setSent] = useState<null | 'email' | 'whatsapp'>(null);
  const [flash, setFlash] = useState(false);

  // "Request a quote" on a service card preselects that service here.
  useEffect(() => {
    let timer = 0;
    const onSelect = (e: Event) => {
      setService((e as CustomEvent<string>).detail);
      setSent(null);
      setFlash(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setFlash(false), 1400);
    };
    window.addEventListener(SELECT_SERVICE_EVENT, onSelect);
    return () => {
      window.removeEventListener(SELECT_SERVICE_EVENT, onSelect);
      window.clearTimeout(timer);
    };
  }, []);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const serviceTitle = services.find((s) => s.id === service)?.title ?? t.other;
    const details = [
      `${t.name}: ${data.get('name')}`,
      `${t.phone}: ${data.get('phone')}`,
      `${t.service}: ${serviceTitle}`,
      '',
      String(data.get('message') ?? ''),
    ].join('\n');

    const via = (e.nativeEvent as SubmitEvent).submitter?.getAttribute('value') === 'email' ? 'email' : 'whatsapp';
    if (via === 'whatsapp') {
      window.open(whatsappHref(`${t.greeting}\n\n${details}`), '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = `mailto:${INQUIRY_EMAIL}?subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(details)}`;
    }
    setSent(via);
  };

  return (
    <div className="form-card" data-reveal>
      {sent ? (
        <div className="form-card__success" role="status">
          <CheckCircle2 aria-hidden="true" />
          <p>{sent === 'whatsapp' ? t.successWhatsapp : t.success}</p>
          <button type="button" className="btn btn--ghost" onClick={() => setSent(null)}>
            {t.again}
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit}>
          <h3 className="form-card__title">{t.title}</h3>

          <div className="field">
            <input id="f-name" name="name" type="text" autoComplete="name" placeholder=" " required />
            <label htmlFor="f-name">{t.name}</label>
          </div>

          <div className="field">
            <input id="f-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder=" " required pattern="[0-9+\-\s()]{7,}" />
            <label htmlFor="f-phone">{t.phone}</label>
          </div>

          <div className={`field field--select${flash ? ' is-flash' : ''}`}>
            <select
              id="f-service"
              name="service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              data-empty={service === '' || undefined}
            >
              <option value="" disabled>
                {t.servicePlaceholder}
              </option>
              {services.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title}
                </option>
              ))}
              <option value="other">{t.other}</option>
            </select>
            <label htmlFor="f-service">{t.service}</label>
            <ChevronDown className="field__chevron" aria-hidden="true" />
          </div>

          <div className="field">
            <textarea id="f-message" name="message" rows={4} placeholder=" " required />
            <label htmlFor="f-message">{t.message}</label>
          </div>

          <div className="form-card__actions">
            <button type="submit" value="whatsapp" className="btn btn--whatsapp btn--lg">
              <WhatsAppIcon />
              {t.submitWhatsapp}
            </button>
            <button type="submit" value="email" className="btn btn--ghost btn--lg">
              <Mail aria-hidden="true" />
              {t.submit}
            </button>
          </div>
          <p className="form-card__note">{t.note}</p>
        </form>
      )}
    </div>
  );
}
