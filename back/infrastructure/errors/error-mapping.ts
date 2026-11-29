import { ConflictException, HttpException } from '@nestjs/common';
import { GraphQLError } from 'graphql';
import { FOREIGN_KEY_VIOLATION, sqlStateOf, UNIQUE_VIOLATION } from '../database/sql-state';
import { FALLBACK_CODE } from './constants';

export const codeOfGraphqlError = (error: GraphQLError): string =>
  typeof error.extensions.code === 'string' ? error.extensions.code : FALLBACK_CODE;

export const statusOfGraphqlError = (error: GraphQLError): number | undefined => {
  const { http } = error.extensions as { http?: { status?: unknown } };
  return typeof http?.status === 'number' ? http.status : undefined;
};

export const conflictFrom = (exception: unknown): ConflictException | undefined => {
  const state = sqlStateOf(exception);
  if (state !== UNIQUE_VIOLATION && state !== FOREIGN_KEY_VIOLATION) return undefined;

  return new ConflictException('The request conflicts with existing data.');
};

// Fastify's own errors (body over the limit, broken JSON, unsupported media type,
// upload over the cap) are not HttpExceptions but carry the status to answer
// with. They are the caller's mistake, not a crash: answered as such, unreported.
export const clientErrorFrom = (exception: unknown): HttpException | undefined => {
  if (!(exception instanceof Error) || !('statusCode' in exception)) return undefined;
  const { statusCode } = exception;
  if (typeof statusCode !== 'number' || statusCode < 400 || statusCode >= 500) return undefined;

  return new HttpException(exception.message, statusCode);
};

export const bodyOf = (failure: HttpException): object => {
  const response = failure.getResponse();
  return typeof response === 'string'
    ? { statusCode: failure.getStatus(), message: response }
    : response;
};
