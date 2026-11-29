import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  RequestTimeoutException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { GqlExecutionContext } from '@nestjs/graphql';
import { catchError, Observable, throwError, timeout, TimeoutError } from 'rxjs';
import { REQUEST_TIMEOUT_MS } from './constants';
import { SKIP_TIMEOUT } from './skip-timeout.decorator';

// Not cancelled: a promise cannot be, so on a timeout the handler keeps running
// and only the caller is answered and stops waiting. That is why a route that
// writes something the caller might resend opts out with `@SkipTimeout()`.
@Injectable()
export class RequestTimeoutInterceptor implements NestInterceptor {
  constructor(private readonly reflector: Reflector) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    if (this.isExempt(context)) return next.handle();

    return next.handle().pipe(
      timeout(REQUEST_TIMEOUT_MS),
      catchError((error: unknown): Observable<never> =>
        throwError((): unknown =>
          error instanceof TimeoutError ? new RequestTimeoutException() : error,
        ),
      ),
    );
  }

  // A subscription is meant to outlive any deadline.
  private isExempt(context: ExecutionContext): boolean {
    if (
      this.reflector.getAllAndOverride<boolean | undefined>(SKIP_TIMEOUT, [
        context.getHandler(),
        context.getClass(),
      ]) === true
    )
      return true;

    return (
      context.getType<string>() === 'graphql' &&
      GqlExecutionContext.create(context).getInfo<{ operation: { operation: string } }>().operation
        .operation === 'subscription'
    );
  }
}
