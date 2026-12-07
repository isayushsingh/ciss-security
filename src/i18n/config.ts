import type { Lang } from './dictionaries';

/** Public site address. Change this one value when moving to a custom domain. */
export const SITE_URL = 'https://cisskanpur.vercel.app';

export const LANG_STORAGE_KEY = 'ciss-lang';

export const LANG_PATH: Record<Lang, string> = { en: '/', hi: '/hi' };

export function storeLang(lang: Lang) {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Storage can be unavailable (private mode, blocked cookies). The choice just won't persist.
  }
}

export function readStoredLang(): Lang | null {
  try {
    const value = localStorage.getItem(LANG_STORAGE_KEY);
    return value === 'en' || value === 'hi' ? value : null;
  } catch {
    return null;
  }
}

/** Event used by service cards to preselect a service in the contact form. */
export const SELECT_SERVICE_EVENT = 'ciss:select-service';

export const PHONE_DISPLAY = '+91 884-0138730';
export const PHONE_HREF = 'tel:+918840138730';
/** International format for structured data. */
export const PHONE_E164 = '+918840138730';
export const PUBLIC_EMAIL = 'cisskanpur@gmail.com';
/** Where the contact form sends inquiries (unchanged from the original site). */
export const INQUIRY_EMAIL = 'ayushs704@gmail.com';

/** WhatsApp number in international format, digits only. */
export const WHATSAPP_NUMBER = '918840138730';

export function whatsappHref(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
