import Image from 'next/image';
import { Phone } from 'lucide-react';
import type { Dict, Lang } from '@/i18n/dictionaries';
import { PHONE_DISPLAY, PHONE_HREF, PUBLIC_EMAIL, whatsappHref } from '@/i18n/config';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';
import LangLink from '@/components/ui/LangLink';

type Props = {
  t: Dict['footer'];
  nav: Dict['nav'];
  faqLabel: string;
  cta: Dict['cta'];
  whatsapp: Dict['whatsapp'];
  address: string[];
  lang: Lang;
};

export default function Footer({ t, nav, faqLabel, cta, whatsapp, address, lang }: Props) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="cta-band" data-reveal>
          <div>
            <h2>{cta.title}</h2>
            <p>{cta.text}</p>
          </div>
          <div className="cta-band__actions">
            <a href={PHONE_HREF} className="btn btn--light btn--lg">
              <Phone aria-hidden="true" />
              {cta.call}
            </a>
            <a
              href={whatsappHref(whatsapp.message)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--whatsapp btn--lg"
            >
              <WhatsAppIcon />
              {whatsapp.label}
            </a>
          </div>
        </div>

        <div className="footer__grid">
          <div className="footer__brand">
            <Image src="/assets/logo.avif" alt="Civil Industrial Security Services" width={1063} height={392} />
            <p>{t.tagline}</p>
          </div>

          <div>
            <h3 className="footer__title">{t.navTitle}</h3>
            <ul className="footer__links">
              {nav.links.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`}>{l.label}</a>
                </li>
              ))}
              <li>
                <a href="#faq">{faqLabel}</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer__title">{t.contactTitle}</h3>
            <ul className="footer__links">
              <li><a href={PHONE_HREF}>{PHONE_DISPLAY}</a></li>
              <li>
                <a href={whatsappHref(whatsapp.message)} target="_blank" rel="noopener noreferrer">
                  {whatsapp.short}
                </a>
              </li>
              <li><a href={`mailto:${PUBLIC_EMAIL}`}>{PUBLIC_EMAIL}</a></li>
              <li className="footer__muted">{address[1]}</li>
            </ul>
          </div>

          <div>
            <h3 className="footer__title">{t.languageTitle}</h3>
            <div className="footer__langs">
              <LangLink to="en" current={lang === 'en'} className="footer__lang">English</LangLink>
              <LangLink to="hi" current={lang === 'hi'} className="footer__lang">हिन्दी</LangLink>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            &copy; {new Date().getFullYear()} {t.company}. {t.rights}
          </span>
          <span>PSARA · PF · ESI</span>
        </div>
      </div>
    </footer>
  );
}
