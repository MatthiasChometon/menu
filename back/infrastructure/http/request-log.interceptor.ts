import {
  CallHandler,
  ExecutionContext,
  HttpStatus,
  Injectable,
  Logger,
  NestInterceptor,
} from '@nestjs/common';
import { Observable, tap } from 'rxjs';
import { labelOf } from './label';

// One line per GraphQL operation that succeeded: what was asked and how long it
// took. A refusal or a failure is logged, with its code, by the exception filter
// (a guard refuses before this interceptor even runs), so each transport has one
// place that logs it.
@Injectable()
export class RequestLogInterceptor implements NestInterceptor {
  private readonly logger = new Logger('Request');

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const label = labelOf(context);
    if (label === undefined) return next.handle();

    const startedAt = performance.now();

    return next.handle().pipe(
      tap({
        complete: (): void => {
          this.logger.log(this.line(label, HttpStatus.OK, startedAt));
        },
      }),
    );
  }

  private line(label: string, status: number, startedAt: number): string {
    return `${label} ${status} ${Math.round(performance.now() - startedAt)}ms`;
  }
}
