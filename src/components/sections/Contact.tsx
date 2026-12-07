import { Clock, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import type { Dict } from '@/i18n/dictionaries';
import { PHONE_DISPLAY, PHONE_HREF, PUBLIC_EMAIL, whatsappHref } from '@/i18n/config';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';
import ContactForm from './ContactForm';

const MAP_EMBED =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3572.8611501531186!2d80.3239663!3d26.427957!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399c470726cc4c77%3A0xbefac35b0bd3d1f!2sCivil%20Industrial%20Security%20Services!5e0!3m2!1sen!2sin!4v1755268105309!5m2!1sen!2sin';
const MAP_LINK =
  'https://www.google.com/maps/search/?api=1&query=Civil+Industrial+Security+Services+Kidwai+Nagar+Kanpur';

type Props = { t: Dict['contact']; services: Dict['services']['items']; whatsapp: Dict['whatsapp'] };

export default function Contact({ t, services, whatsapp }: Props) {
  return (
    <section id="contact" className="section">
      <div className="container contact">
        <div className="contact__info">
          <div className="section-head" data-reveal>
            <p className="eyebrow">{t.eyebrow}</p>
            <h2>{t.title}</h2>
            <p className="section-head__intro">{t.intro}</p>
          </div>

          <ul className="contact__list" data-reveal>
            <li>
              <span className="contact__icon"><MapPin aria-hidden="true" /></span>
              <span>
                <small>{t.officeLabel}</small>
                {t.address[0]}
                <br />
                {t.address[1]}
              </span>
            </li>
            <li>
              <span className="contact__icon"><Phone aria-hidden="true" /></span>
              <span>
                <small>{t.phoneLabel}</small>
                <a href={PHONE_HREF} className="link">{PHONE_DISPLAY}</a>
              </span>
            </li>
            <li>
              <span className="contact__icon contact__icon--wa"><WhatsAppIcon /></span>
              <span>
                <small>{whatsapp.short}</small>
                <a href={whatsappHref(whatsapp.message)} target="_blank" rel="noopener noreferrer" className="link">
                  {whatsapp.label}
                </a>
              </span>
            </li>
            <li>
              <span className="contact__icon"><Mail aria-hidden="true" /></span>
              <span>
                <small>{t.emailLabel}</small>
                <a href={`mailto:${PUBLIC_EMAIL}`} className="link">{PUBLIC_EMAIL}</a>
              </span>
            </li>
            <li>
              <span className="contact__icon"><Clock aria-hidden="true" /></span>
              <span>
                <small>{t.hoursLabel}</small>
                {t.hours}
              </span>
            </li>
          </ul>

          <p className="contact__urgent" data-reveal>
            <span className="live-dot" aria-hidden="true" />
            {t.urgent}
          </p>
        </div>

        <ContactForm t={t.form} services={services.map(({ id, title }) => ({ id, title }))} />

        <div className="contact__map" data-reveal>
          <iframe
            title={t.mapTitle}
            src={MAP_EMBED}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn--light btn--sm contact__directions">
            <Navigation aria-hidden="true" />
            {t.directions}
          </a>
        </div>
      </div>
    </section>
  );
}
