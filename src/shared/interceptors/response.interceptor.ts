/**
 * Response Interceptor
 * 
 * Intercepta todas las respuestas exitosas y las formatea de manera consistente.
 * Solo se aplica a respuestas exitosas (no errores).
 */

import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Request } from 'express';

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  timestamp: string;
  path: string;
  method: string;
}

@Injectable()
export class ResponseInterceptor<T>
  implements NestInterceptor<T, ApiResponse<T>>
{
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<ApiResponse<T>> {
    const request = context.switchToHttp().getRequest<Request>();
    
    return next.handle().pipe(
      map((data) => {
        // Si la respuesta ya tiene el formato esperado con success, la devolvemos tal como está
        if (data && typeof data === 'object' && 'success' in data) {
          return {
            ...data,
            timestamp: new Date().toISOString(),
            path: request.url,
            method: request.method,
          };
        }

        // Si la respuesta tiene data y message (formato de nuestros controladores), la formateamos
        if (data && typeof data === 'object' && 'data' in data && 'message' in data) {
          return {
            success: true,
            ...data,
            timestamp: new Date().toISOString(),
            path: request.url,
            method: request.method,
          };
        }

        // Si no, la formateamos como respuesta simple
        return {
          success: true,
          data,
          timestamp: new Date().toISOString(),
          path: request.url,
          method: request.method,
        };
      }),
    );
  }
}
