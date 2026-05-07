import { Request, Response, NextFunction } from "express"
import * as authService from "./auth.service"

export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await authService.register(req.body)
    res.status(201).json({ status: "success", message: "OTP sent to email", data: result })
  } catch (err) { next(err) }
}

export const verifyAccount = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await authService.verifyAccount(req.body)
    res.json({ status: "success", message: "Account verified" })
  } catch (err) { next(err) }
}

export const resendOtp = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await authService.resendOtp(req.body.email)
    res.json({ status: "success", message: "OTP resent" })
  } catch (err) { next(err) }
}

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const tokens = await authService.login(req.body)
    res.json({ status: "success", data: tokens })
  } catch (err) { next(err) }
}

export const forgotPassword = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await authService.forgotPassword(req.body.email)
    res.json({ status: "success", message: "OTP sent to email" })
  } catch (err) { next(err) }
}

export const resetPassword = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await authService.resetPassword(req.body)
    res.json({ status: "success", message: "Password reset successfully" })
  } catch (err) { next(err) }
}

export const refreshTokens = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { userId, refreshToken } = req.body
    const tokens = await authService.refreshTokens(userId, refreshToken)
    res.json({ status: "success", data: tokens })
  } catch (err) { next(err) }
}

export const logout = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await authService.logout(req.user!.id)
    res.json({ status: "success", message: "Logged out" })
  } catch (err) { next(err) }
}
