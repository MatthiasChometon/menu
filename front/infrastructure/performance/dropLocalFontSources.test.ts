import { describe, expect, it } from 'vitest';
import { dropLocalFontSources } from './dropLocalFontSources';

describe('dropLocalFontSources', () => {
  it('keeps only the file of a self-hosted face', () => {
    const face =
      '@font-face{font-family:Instrument Sans;src:local(Instrument Sans Bold),local(Other),url(/a.woff2)format("woff2");font-display:swap}';

    expect(dropLocalFontSources(face)).toBe(
      '@font-face{font-family:Instrument Sans;src:url(/a.woff2)format("woff2");font-display:swap}',
    );
  });

  it('leaves a metric fallback face alone', () => {
    const face =
      '@font-face{font-family:X Fallback;src:local(Arial),local(ArialMT);size-adjust:90%}';

    expect(dropLocalFontSources(face)).toBe(face);
  });
});
