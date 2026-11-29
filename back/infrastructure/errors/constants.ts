import { HttpStatus } from '@nestjs/common';

/** The stable `extensions.code` a client can switch on, for each status it may meet. */
export const CODE_BY_STATUS: Partial<Record<number, string>> = {
  [HttpStatus.BAD_REQUEST]: 'BAD_USER_INPUT',
  [HttpStatus.UNAUTHORIZED]: 'UNAUTHENTICATED',
  [HttpStatus.FORBIDDEN]: 'FORBIDDEN',
  [HttpStatus.NOT_FOUND]: 'NOT_FOUND',
  [HttpStatus.CONFLICT]: 'CONFLICT',
  [HttpStatus.TOO_MANY_REQUESTS]: 'TOO_MANY_REQUESTS',
};

/** The code of every status that has none of its own, and of a crash. */
export const FALLBACK_CODE = 'INTERNAL_SERVER_ERROR';
