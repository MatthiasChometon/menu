import type { MailMessage } from '../../../infrastructure/mail/token';
import { composeEmail } from '../emails/email-message';
import { ACCOUNT_EXISTS_WORDING } from './wording';

// Sent when somebody tries to register an address that already has an account.
// The registration route answers the same 202 either way, so a stranger cannot
// tell a free address from a taken one by its response; only this message
// differs, and it reaches the address's real owner alone.
export const accountExistsEmail = (to: string, locale: string, frontUrl: string): MailMessage =>
  composeEmail(ACCOUNT_EXISTS_WORDING, to, frontUrl, locale);
