import type { Locale } from './locale.type';

export type EmailWording = {
  subject: string;
  heading: string;
  lead: string;
  button: string;
  /** Absent when the mail has no link to copy by hand. */
  fallback?: string;
  ignore: string;
};

export type LocalisedWording = Record<Locale, EmailWording>;
