// ============================================
// ERRORS — AppError (clase de errores operacionales)
// ============================================

import { is } from "zod/locales";     

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly isOperational: boolean;

  constructor(statusCode: number, message: string, isOperational: boolean = true) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    // Asegura que la cadena de prototipos se mantenga correctamente en TypeScript
    Object.setPrototypeOf(this, new.target.prototype);
    // Captura el stack trace ocultando el constructor de esta propia clase
    Error.captureStackTrace(this, this.constructor);
  }
}
export function isAppError(err: unknown): err is AppError {
  return err instanceof AppError;
}