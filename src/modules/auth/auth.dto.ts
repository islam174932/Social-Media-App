import { z } from "zod"

export const registerDto = z.object({
  name: z.string().min(2).max(50),
  email: z.string().email(),
  password: z.string().min(6),
})

export const loginDto = z.object({
  email: z.string().email(),
  password: z.string().min(1),
})

export const verifyAccountDto = z.object({
  email: z.string().email(),
  otp: z.string().length(6),
})

export const resendOtpDto = z.object({
  email: z.string().email(),
})

export const forgotPasswordDto = z.object({
  email: z.string().email(),
})

export const resetPasswordDto = z.object({
  email: z.string().email(),
  otp: z.string().length(6),
  newPassword: z.string().min(6),
})

export type RegisterDto = z.infer<typeof registerDto>
export type LoginDto = z.infer<typeof loginDto>
export type VerifyAccountDto = z.infer<typeof verifyAccountDto>
export type ResendOtpDto = z.infer<typeof resendOtpDto>
export type ForgotPasswordDto = z.infer<typeof forgotPasswordDto>
export type ResetPasswordDto = z.infer<typeof resetPasswordDto>
