// ============================================
// MIDDLEWARES — errorHandler (4 parámetros)
// ============================================
import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { AppError } from '../errors/AppError.js';
import { logger } from '../config/logger.js';

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  const isProduction = process.env['NODE_ENV'] === 'production';

  // 1. Errores de Validación (ZodError)
  if (err instanceof ZodError) {
    res.status(400).json({
      error: 'Validation Error',
      message: 'Los datos enviados contienen errores de validación',
      issues: err.issues.map((issue) => ({
        field: issue.path.join('.'),
        message: issue.message,
      })),
    });
    return;
  }

  // 2. Errores Operacionales de Negocio (AppError)
  if (err instanceof AppError) {
    logger.warn(`[AppError] ${err.statusCode} - ${err.message}`);
    res.status(err.statusCode).json({
      error: 'Application Error',
      message: err.message,
    });
    return;
  }

  // 3. Errores Genéricos Internos (500)
  const nativeError = err instanceof Error ? err : new Error(String(err));
  logger.error(`[InternalError] ${nativeError.stack || nativeError.message}`);
  
  res.status(500).json({
    error: 'Internal Server Error',
    message: isProduction ? 'Algo salió mal en el servidor' : nativeError.message,
  });
}