import type { EmailWording } from './wording.type';

// The plain-text part is not a courtesy: a client that refuses HTML would
// otherwise show an empty message, and the link has to survive that.
export const renderEmailText = (text: EmailWording, url: string): string => {
  const link = text.fallback === undefined ? url : `${text.fallback}\n${url}`;

  return `${text.heading}\n\n${text.lead}\n\n${link}\n\n${text.ignore}\n`;
};
