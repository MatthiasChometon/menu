import type { MailMessage } from '../../../infrastructure/mail/token';
import { renderEmailHtml } from './email-html';
import { renderEmailText } from './email-text';
import { resolveLocale } from './locale';
import type { LocalisedWording } from './wording.type';

// The wording lives in the domain, never in infrastructure: what we say to a
// reader is a product decision, and the mail layer only carries bytes. Each mail
// is written in both languages the site speaks, chosen from the language the
// account was opened in: a mail that arrives out of nowhere in the wrong
// language reads exactly like a phishing attempt.
export const composeEmail = (
  wording: LocalisedWording,
  to: string,
  url: string,
  locale: string,
): MailMessage => {
  const text = wording[resolveLocale(locale)];

  return {
    to,
    subject: text.subject,
    html: renderEmailHtml(text, url),
    text: renderEmailText(text, url),
  };
};
