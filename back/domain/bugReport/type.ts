import type { BugSeverity, BugStatus } from './enum';

/** Everything the browser can say about itself, so nobody has to describe it.
 *  Gathered rather than asked: a person who has just hit a bug should not also
 *  have to work out their screen size. */
export type ReportContext = {
  /** The page they were on. The single most useful line for finding it again. */
  page: string;
  userAgent: string;
  /** Width by height in CSS pixels — how a layout bug is reproduced. */
  viewport: string;
  locale: string;
};

export type BugReportRecord = {
  id: string;
  userId: string | null;
  severity: BugSeverity;
  message: string;
  context: ReportContext;
  status: BugStatus;
  createdAt: Date;
};

/** A report plus the address to answer it at. Null once that account is gone. */
export type ReportWithReporter = BugReportRecord & {
  reporterEmail: string | null;
  reporterBlocked: boolean;
};
