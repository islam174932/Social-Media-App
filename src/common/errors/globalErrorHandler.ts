import { Request, Response, NextFunction } from "express"
import AppError from "./AppError"

const globalErrorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      status: "error",
      message: err.message,
    })
  }

  console.error("Unexpected error:", err)
  return res.status(500).json({
    status: "error",
    message: "Something went wrong",
  })
}

export default globalErrorHandler
