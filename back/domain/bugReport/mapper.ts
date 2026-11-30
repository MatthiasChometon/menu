import { BugReport } from './model';
import type { BugReportRecord } from './type';

export const presentBugReport = (
  record: BugReportRecord,
  reporterEmail: string | null,
  reporterBlocked = false,
): BugReport => ({
  id: record.id,
  severity: record.severity,
  message: record.message,
  context: record.context,
  status: record.status,
  reportedBy: reporterEmail,
  reporterBlocked,
  createdAt: record.createdAt.toISOString(),
});
