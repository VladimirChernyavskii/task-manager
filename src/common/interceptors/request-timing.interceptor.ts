import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import type { LoggerService } from '@nestjs/common';
import type { Request } from 'express';
import type { Observable } from 'rxjs';
import { tap } from 'rxjs';

@Injectable()
export class RequestTimingInterceptor implements NestInterceptor {
  constructor(private readonly logger: LoggerService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest<Request>();
    const startTime = Date.now();

    return next.handle().pipe(
      tap({
        next: () => {
          const duration = Date.now() - startTime;

          this.logger.log(
            `${request.method} ${request.url} → ${duration}ms`,
            'RequestTimingInterceptor',
          );
        },
        error: () => {
          const duration = Date.now() - startTime;

          this.logger.log(
            `${request.method} ${request.url} → ${duration}ms`,
            'RequestTimingInterceptor',
          );
        },
      }),
    );
  }
}