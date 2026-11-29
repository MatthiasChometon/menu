export const DURATION_MS = {
  hour: 60 * 60 * 1000,
  day: 24 * 60 * 60 * 1000,
};

// What is spammable here is attention, not storage: a row costs nothing, an
// email that pulls somebody out of what they were doing costs a great deal. So
// the cap is on the announcements and never on the reports — somebody who has
// just hit their fourth bug of the evening still gets to describe it, and it
// still reaches the screen.
//
// Three an hour is more than a real reader ever files in one sitting, and ten a
// day bounds a bad night without ever refusing a word.
//
// `perHourInTotal` is a ceiling that counts nobody in particular. The two caps
// above are per account, which somebody determined defeats by opening more
// accounts — registration allows about forty an hour from one address. This one
// bounds the inbox whatever happens. Past it a report is still saved and still
// reaches the screen; only the announcement waits.
//
// Settable (BUG_NOTICES_PER_HOUR), because the right number depends on how many
// people use the site: twenty is generous for a household and mean for a
// hundred readers, and that is a figure to turn without a deployment.
export const NOTICE_CAPS = {
  perHour: 3,
  perDay: 10,
  perHourInTotal: 20,
};

// Long enough to say something, short enough that the column cannot be used as
// storage. "It doesn't work" is ten characters and is still a real report.
export const MESSAGE_LENGTH = { min: 10, max: 2000 };

// The browser fills these in. They are still validated: they arrive from a
// client, and a client is never a reason to trust a string.
export const CONTEXT_MAX_LENGTH = { page: 400, userAgent: 400, viewport: 64, locale: 32 };
