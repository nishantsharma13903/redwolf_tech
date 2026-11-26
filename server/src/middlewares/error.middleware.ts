import type {
  Request,
  Response,
  NextFunction,
} from "express";
import AppError from "../utils/AppError.js";

const errorMiddleware = (
  error: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  const requestError = error as Error & { status?: number; type?: string };
  const isBadJson = requestError.type === "entity.parse.failed";
  const isLargeBody = requestError.status === 413;

  const statusCode = error instanceof AppError
    ? error.statusCode
    : isBadJson
      ? 400
      : isLargeBody
        ? 413
        : 500;

  if (statusCode === 500) console.error(error);

  let message = "Internal server error";
  if (error instanceof AppError) message = error.message;
  if (isBadJson) message = "Invalid JSON in request body";
  if (isLargeBody) message = "Request body is too large";

  res.status(statusCode).json({
    success: false,
    message,
  });
};

export default errorMiddleware;
