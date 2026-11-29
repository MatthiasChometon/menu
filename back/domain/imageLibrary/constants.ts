export const KINDS = ['recipe', 'food'] as const;

/** The identifiers the site content uses. The API cannot check a dish exists -
 *  the catalogue is content, not a table - but it can refuse anything that is
 *  not shaped like an identifier, which keeps junk out of the folder. */
export const IMAGE_ID = /^[A-Za-z][A-Za-z0-9]{0,63}$/;

// What the cards actually display. A photograph off a phone is three thousand
// pixels wide and four megabytes; served as-is it would undo the whole point of
// moving the images out.
export const CONVERSION = { maxWidth: 800, quality: 78 };

export const MANIFEST_FILE = 'manifest.json';

// How much of the converted bytes' hash goes into the file name.
export const HASH_LENGTH = 8;
