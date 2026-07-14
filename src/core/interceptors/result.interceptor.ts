import {
  CallHandler,
  ExecutionContext,
  HttpException,
  HttpStatus,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Result, RESULT_BRAND } from '@/core/result';

@Injectable()
export class ResultInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    return next.handle().pipe(
      map((data) => {
        // Элегантная и Type-Safe проверка через Symbol (Branded Type)
        const isResult = data && typeof data === 'object' && RESULT_BRAND in data;

        if (!isResult) {
          return data;
        }

        const result = data as Result<unknown, unknown>;

        if (result.success) {
          return result.data;
        }

        const error = result.error as Record<string, unknown> | undefined;
        const statusCode = typeof error?.status === 'number' ? error.status : HttpStatus.BAD_REQUEST;
        const errorKey = typeof error?.key === 'string' ? error.key : 'errors.system.internal_error';
        
        throw new HttpException(
          { success: false, key: errorKey },
          statusCode,
        );
      }),
    );
  }
}
