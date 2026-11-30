// A self-hosted face lists `local(Name)` sources before its file. Each one makes the first layout
// look the font up among the installed ones, and a visitor who has the family installed is the
// exception, so the file is the only source kept. Metric fallback faces (no url()) keep their
// local() sources: those are what they are made of.
const FONT_FACE = /@font-face\s*\{[^}]*\}/g;
const LOCAL_SOURCE = /local\([^)]*\)\s*,\s*/g;

export const dropLocalFontSources = (text: string): string =>
  text.replace(FONT_FACE, (face): string =>
    face.includes('url(') ? face.replace(LOCAL_SOURCE, '') : face,
  );
