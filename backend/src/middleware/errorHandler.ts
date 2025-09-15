import { Request, Response, NextFunction } from 'express';

interface CustomError extends Error {
  statusCode?: number;
  status?: string;
  isOperational?: boolean;
  errors?: any[];
  code?: number;
}

// Handle MongoDB Cast Errors
const handleCastErrorDB = (err: any): CustomError => {
  const message = `Invalid ${err.path}: ${err.value}`;
  return new Error(message) as CustomError;
};

// Handle MongoDB Duplicate Field Errors
const handleDuplicateFieldsDB = (err: any): CustomError => {
  const field = Object.keys(err.keyValue)[0];
  const value = err.keyValue[field];
  const message = `Duplicate field value: ${field} - '${value}'. Please use another value!`;
  const error = new Error(message) as CustomError;
  error.statusCode = 400;
  return error;
};

// Handle MongoDB Validation Errors
const handleValidationErrorDB = (err: any): CustomError => {
  const errors = Object.values(err.errors).map((val: any) => val.message);
  const message = `Invalid input data. ${errors.join('. ')}`;
  const error = new Error(message) as CustomError;
  error.statusCode = 400;
  return error;
};

// Handle JWT Errors
const handleJWTError = (): CustomError => {
  const error = new Error('Invalid token. Please log in again!') as CustomError;
  error.statusCode = 401;
  return error;
};

// Handle JWT Expired Error
const handleJWTExpiredError = (): CustomError => {
  const error = new Error('Your token has expired! Please log in again.') as CustomError;
  error.statusCode = 401;
  return error;
};

// Send Error in Development
const sendErrorDev = (err: CustomError, res: Response): void => {
  res.status(err.statusCode || 500).json({
    success: false,
    error: err,
    message: err.message,
    stack: err.stack
  });
};

// Send Error in Production
const sendErrorProd = (err: CustomError, res: Response): void => {
  // Operational, trusted error: send message to client
  if (err.isOperational) {
    res.status(err.statusCode || 500).json({
      success: false,
      message: err.message
    });
  } else {
    // Programming or other unknown error: don't leak error details
    console.error('ERROR 💥', err);

    res.status(500).json({
      success: false,
      message: 'Something went wrong!'
    });
  }
};

// Global Error Handler
export const errorHandler = (
  err: CustomError,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  if (process.env.NODE_ENV === 'development') {
    sendErrorDev(err, res);
  } else {
    let error = { ...err };
    error.message = err.message;

    // MongoDB CastError
    if (err.name === 'CastError') error = handleCastErrorDB(error);

    // MongoDB Duplicate Key Error
    if (err.code === 11000) error = handleDuplicateFieldsDB(error);

    // MongoDB Validation Error
    if (err.name === 'ValidationError') error = handleValidationErrorDB(error);

    // JWT Errors
    if (err.name === 'JsonWebTokenError') error = handleJWTError();
    if (err.name === 'TokenExpiredError') error = handleJWTExpiredError();

    sendErrorProd(error, res);
  }
};

// Async Error Handler Wrapper
export const catchAsync = (fn: Function) => {
  return (req: Request, res: Response, next: NextFunction) => {
    fn(req, res, next).catch(next);
  };
};