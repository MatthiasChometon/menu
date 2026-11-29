import type { MailMessage } from '../../../infrastructure/mail/token';
import { composeEmail } from '../emails/email-message';
import { VERIFICATION_WORDING } from './wording';

export const verificationEmail = (to: string, url: string, locale: string): MailMessage =>
  composeEmail(VERIFICATION_WORDING, to, url, locale);
