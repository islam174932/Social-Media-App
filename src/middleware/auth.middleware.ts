import { Request, Response, NextFunction } from "express"
import jwt from "jsonwebtoken"
import AppError from "../common/errors/AppError"
import userRepository from "../modules/user/user.repository"

const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return next(new AppError("No token provided", 401))
    }

    const token = authHeader.split(" ")[1]
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET as string) as { id: string }

    const user = await userRepository.findById(decoded.id)
    if (!user) return next(new AppError("User not found", 404))
    if (user.isBanned) return next(new AppError("Account is banned", 403))

    req.user = user
    next()
  } catch {
    return next(new AppError("Invalid or expired token", 401))
  }
}

export default authMiddleware
