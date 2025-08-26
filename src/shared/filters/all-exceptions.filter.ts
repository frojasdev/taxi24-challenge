/**
 * Global Exception Filter
 * 
 * Maneja todas las excepciones de la aplicación y las convierte en respuestas HTTP consistentes.
 * 
 */

import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let status: number = HttpStatus.INTERNAL_SERVER_ERROR;
    let message: string = 'Error interno del servidor';
    let error: string = 'InternalServerError';
    let details: any = undefined;

    if (exception instanceof HttpException) {
      // Excepciones HTTP de NestJS (NotFoundException, BadRequestException, etc.)
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse();
      
      if (typeof exceptionResponse === 'string') {
        message = exceptionResponse;
        error = exception.message;
      } else if (typeof exceptionResponse === 'object') {
        const responseObj = exceptionResponse as any;
        message = responseObj.message || exception.message;
        error = responseObj.error || exception.constructor.name;
        details = responseObj.details;
      }
    } else if (exception instanceof Error) {
      // Errores de aplicación no manejados
      status = HttpStatus.INTERNAL_SERVER_ERROR;
      message = 'Error interno del servidor';
      error = 'InternalServerError';
      
      // En desarrollo, mostramos más detalles
      if (process.env.NODE_ENV === 'development') {
        details = {
          originalError: exception.message,
          stack: exception.stack,
        };
      }
    } else {
      // Errores desconocidos
      status = HttpStatus.INTERNAL_SERVER_ERROR;
      message = 'Error interno del servidor';
      error = 'UnknownError';
    }

    // Log del error para debugging
    this.logger.error(
      `${request.method} ${request.url} - ${status} - ${message}`,
      exception instanceof Error ? exception.stack : exception,
    );

    // Respuesta HTTP consistente
    const errorResponse = {
      success: false,
      error,
      message,
      details,
      timestamp: new Date().toISOString(),
      path: request.url,
      method: request.method,
    };

    // Remover campos undefined para una respuesta más limpia
    Object.keys(errorResponse).forEach(key => {
      if (errorResponse[key] === undefined) {
        delete errorResponse[key];
      }
    });

    response.status(status).json(errorResponse);
  }
}
