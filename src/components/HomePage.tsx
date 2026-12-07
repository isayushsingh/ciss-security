import { Phone } from 'lucide-react';
import { dictionaries, type Lang } from '@/i18n/dictionaries';
import { PHONE_HREF, whatsappHref } from '@/i18n/config';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';
import Reveal from '@/components/ui/Reveal';
import LanguageGate from '@/components/LanguageGate';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import Services from '@/components/sections/Services';
import Gallery from '@/components/sections/Gallery';
import WhyUs from '@/components/sections/WhyUs';
import Process from '@/components/sections/Process';
import About from '@/components/sections/About';
import Contact from '@/components/sections/Contact';
import Faq from '@/components/sections/Faq';
import JsonLd from '@/components/JsonLd';

export default function HomePage({ lang }: { lang: Lang }) {
  const t = dictionaries[lang];

  return (
    <div className="site" lang={lang} data-lang={lang}>
      <a href="#main" className="skip-link">
        {lang === 'hi' ? 'मुख्य सामग्री पर जाएँ' : 'Skip to content'}
      </a>
      <JsonLd lang={lang} />
      <Reveal />
      <LanguageGate lang={lang} />
      <Navbar t={t.nav} lang={lang} />

      <main id="main">
        <Hero t={t.hero} />
        <Services t={t.services} />
        <Gallery t={t.gallery} />
        <WhyUs t={t.why} />
        <Process t={t.process} />
        <About t={t.about} />
        <Faq t={t.faq} />
        <Contact t={t.contact} services={t.services.items} whatsapp={t.whatsapp} />
      </main>

      <Footer t={t.footer} nav={t.nav} faqLabel={t.faq.eyebrow} cta={t.cta} whatsapp={t.whatsapp} address={t.contact.address} lang={lang} />

      <div className="fabs">
        <a
          href={whatsappHref(t.whatsapp.message)}
          target="_blank"
          rel="noopener noreferrer"
          className="wa-fab"
          aria-label={t.whatsapp.label}
        >
          <WhatsAppIcon />
          <span className="wa-fab__label">{t.whatsapp.label}</span>
        </a>
        <a href={PHONE_HREF} className="call-fab" aria-label={t.callNow}>
          <Phone aria-hidden="true" />
          <span>{t.callNow}</span>
        </a>
      </div>
    </div>
  );
}
