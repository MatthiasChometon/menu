import { ImprovementRequest } from './model';
import type { ImprovementRequestRecord } from './type';

export const presentImprovementRequest = (
  record: ImprovementRequestRecord,
  requesterEmail: string | null,
): ImprovementRequest => ({
  id: record.id,
  importance: record.importance,
  message: record.message,
  context: record.context,
  status: record.status,
  requestedBy: requesterEmail,
  createdAt: record.createdAt.toISOString(),
});
