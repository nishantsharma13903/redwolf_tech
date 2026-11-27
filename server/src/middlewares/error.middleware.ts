import AppError from "../utils/AppError.js";
import type { Request, Response, NextFunction } from "express";

const errorMiddleware = (
  error: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  // const requestError = error as Error & { status?: number; type?: string };

  const statusCode = error instanceof AppError ? error.statusCode : 500;

  if (statusCode === 500) console.error(error);

  let message = "Internal server error";
  if (error instanceof AppError) message = error.message;

  res.status(statusCode).json({
    success: false,
    message,
  });
};

export default errorMiddleware;
