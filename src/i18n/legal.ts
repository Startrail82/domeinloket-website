import type { Lang } from './ui';

// Sleutel (bestandsnaam) naar url-slug per taal. De app linkt naar deze adressen.
export const legalSlugs = {
  terms: { nl: 'voorwaarden', en: 'terms' },
  'registration-terms': { nl: 'voorwaarden-domeinregistratie', en: 'domain-registration-terms' },
  privacy: { nl: 'privacy', en: 'privacy' },
  cookies: { nl: 'cookies', en: 'cookies' },
} as const;
export type LegalKey = keyof typeof legalSlugs;
export const legalKeys = Object.keys(legalSlugs) as LegalKey[];

export const legalTitles: Record<LegalKey, Record<Lang, string>> = {
  terms: { nl: 'Algemene voorwaarden', en: 'General terms and conditions' },
  'registration-terms': { nl: 'Bijzondere voorwaarden domeinregistratie', en: 'Special terms for domain registration' },
  privacy: { nl: 'Privacyverklaring', en: 'Privacy statement' },
  cookies: { nl: 'Cookiebeleid', en: 'Cookie policy' },
};

export const legalDescriptions: Record<LegalKey, Record<Lang, string>> = {
  terms: { nl: 'De algemene voorwaarden van Domeinloket voor het registreren en beheren van domeinnamen.', en: 'The general terms and conditions of Domeinloket for registering and managing domain names.' },
  'registration-terms': { nl: 'De bijzondere voorwaarden voor domeinregistratie bij Domeinloket: registrantgegevens, verlenging en overdracht.', en: 'The special terms for domain registration at Domeinloket: registrant details, renewal and transfer.' },
  privacy: { nl: 'Hoe Domeinloket omgaat met je persoonsgegevens: welke gegevens we bewaren, waarom en hoe lang.', en: 'How Domeinloket handles your personal data: what we keep, why and for how long.' },
  cookies: { nl: 'Welke cookies Domeinloket gebruikt en waarom.', en: 'Which cookies Domeinloket uses and why.' },
};
