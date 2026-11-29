import type { MailMessage } from '../../../infrastructure/mail/token';
import { composeEmail } from '../emails/email-message';
import { PASSWORD_RESET_WORDING } from './wording';

export const passwordResetEmail = (to: string, url: string, locale: string): MailMessage =>
  composeEmail(PASSWORD_RESET_WORDING, to, url, locale);
