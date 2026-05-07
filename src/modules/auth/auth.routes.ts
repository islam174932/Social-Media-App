import { Router } from "express"
import * as authController from "./auth.controller"
import validate from "../../middleware/validate.middleware"
import authMiddleware from "../../middleware/auth.middleware"
import {
  registerDto,
  loginDto,
  verifyAccountDto,
  resendOtpDto,
  forgotPasswordDto,
  resetPasswordDto,
} from "./auth.dto"

const authRouter = Router()

authRouter.post("/register", validate(registerDto), authController.register)
authRouter.post("/verify", validate(verifyAccountDto), authController.verifyAccount)
authRouter.post("/resend-otp", validate(resendOtpDto), authController.resendOtp)
authRouter.post("/login", validate(loginDto), authController.login)
authRouter.post("/forgot-password", validate(forgotPasswordDto), authController.forgotPassword)
authRouter.post("/reset-password", validate(resetPasswordDto), authController.resetPassword)
authRouter.post("/refresh", authController.refreshTokens)
authRouter.post("/logout", authMiddleware, authController.logout)

export default authRouter
