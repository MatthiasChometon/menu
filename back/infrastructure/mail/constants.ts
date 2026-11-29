// Nodemailer's own defaults are measured in minutes. A mail server that stops
// answering must not pin a request, or a background announcement, for that long.
export const MAIL_TIMEOUT_MS = 10_000;

export const DEFAULT_MAIL_PORT = 465;
