export type LegalNamespace = 'notice' | 'privacy' | 'terms';

export type LegalSection = { title: string; body: string[] };

export type LegalTexts = { title: string; lead: string; sections: unknown };
