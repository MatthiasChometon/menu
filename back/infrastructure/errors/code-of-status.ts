import { CODE_BY_STATUS, FALLBACK_CODE } from './constants';

export const codeOfStatus = (status: number): string => CODE_BY_STATUS[status] ?? FALLBACK_CODE;
