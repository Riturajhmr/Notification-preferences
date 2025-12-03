import { Request, Response, NextFunction } from 'express';
import { NotFoundError } from '../errors/not-found.error';
import { ForbiddenError } from '../errors/forbidden.error';

/**
 * Error handling middleware
 * Centralized error handling for all routes
 */
export function errorHandler(err: Error, req: Request, res: Response, next: NextFunction): void {
  // Handle custom errors
  if (err instanceof NotFoundError) {
    res.status(404).json({
      error: 'Not Found',
      message: err.message,
    });
    return;
  }

  if (err instanceof ForbiddenError) {
    res.status(403).json({
      error: 'Forbidden',
      message: err.message,
    });
    return;
  }

  // Handle validation errors (from express-validator or class-validator)
  if (err.name === 'ValidationError') {
    res.status(400).json({
      error: 'Validation Error',
      message: err.message,
    });
    return;
  }

  // Handle MongoDB duplicate key errors
  if (err.name === 'MongoServerError' && (err as any).code === 11000) {
    res.status(409).json({
      error: 'Conflict',
      message: 'Resource already exists',
    });
    return;
  }

  // Handle invalid ObjectId errors
  if (err.name === 'CastError') {
    res.status(400).json({
      error: 'Invalid ID',
      message: 'Invalid ID format',
    });
    return;
  }

  // Default error handler
  console.error('Unhandled error:', err);
  res.status(500).json({
    error: 'Internal Server Error',
    message: process.env.NODE_ENV === 'production' ? 'An error occurred' : err.message,
  });
}

