import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
// import { Prisma } from '@prisma/client';
import { Prisma } from '@/generated/prisma/client.js';

// Custom error class for operational errors
export class AppError extends Error {
  public readonly statusCode: number;
  public readonly isOperational: boolean;

  constructor(message: string, statusCode: number, isOperational = true) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    Error.captureStackTrace(this, this.constructor);
  }
}    

// Global error handler middleware
export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  console.error('Error:', err);

  // Handle Zod validation errors
  if (err instanceof ZodError) {
    const errors = err.issues.reduce(
      (acc, curr) => {
        const path = curr.path.join('.');
        if (!acc[path]) acc[path] = [];
        acc[path].push(curr.message);
        return acc;
      },
      {} as Record<string, string[]>,
    );

    return res.status(400).json({
      success: false,
      error: 'Validation failed',
      errors,
    });
  }

  // Handle Prisma known errors
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === 'P2002') {
      return res.status(409).json({
        success: false,
        error: `Duplicate field: ${err.meta?.target}`,
      });
    }
    if (err.code === 'P2025') {
      return res.status(404).json({
        success: false,
        error: 'Record not found',
      });
    }
  }

  // Handle custom AppError
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      error: err.message,
    });
  }

  // Handle unexpected errors
  return res.status(500).json({
    success: false,
    error:
      process.env.NODE_ENV === 'development'
        ? err.message
        : 'Internal server error',
  });
};
