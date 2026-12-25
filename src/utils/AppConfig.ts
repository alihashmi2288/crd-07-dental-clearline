import type { LocalePrefixMode } from 'next-intl/routing';

const localePrefix: LocalePrefixMode = 'as-needed';

/** Centralized application configuration for Clearline Dental */
export const AppConfig = {
  name: 'Clearline Dental',
  tagline: 'Cosmetic, Implant & Family Dentistry Studio',
  city: 'Boston, MA',
  address: '248 Newbury Street, Suite 300, Boston, MA 02116',
  phone: '(617) 555-0194',
  email: 'hello@clearlinedentalboston.com',
  i18n: {
    locales: ['en'],
    defaultLocale: 'en',
    localePrefix,
  },
};
