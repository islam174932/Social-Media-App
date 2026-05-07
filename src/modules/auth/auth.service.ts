import bcrypt from "bcryptjs"
import jwt, { SignOptions } from "jsonwebtoken"
import crypto from "crypto"
import AppError from "../../common/errors/AppError"
import userRepository from "../user/user.repository"
import { sendMail, otpEmailTemplate } from "../../providers/mail.provider"
import { setCache, getCache, deleteCache } from "../../providers/redis.provider"
import {
  RegisterDto,
  LoginDto,
  VerifyAccountDto,
  ResetPasswordDto,
} from "./auth.dto"

const OTP_TTL = 600

const generateOtp = () => crypto.randomInt(100000, 999999).toString()

const generateTokens = (userId: string) => {
  const accessOptions: SignOptions = { expiresIn: "1d" }
  const refreshOptions: SignOptions = { expiresIn: "7d" }

  const accessToken = jwt.sign(
    { id: userId },
    process.env.JWT_ACCESS_SECRET as string,
    accessOptions
  )
  const refreshToken = jwt.sign(
    { id: userId },
    process.env.JWT_REFRESH_SECRET as string,
    refreshOptions
  )
  return { accessToken, refreshToken }
}

export const register = async (data: RegisterDto) => {
  const existing = await userRepository.findByEmail(data.email)
  if (existing) throw new AppError("Email already in use", 409)

  const hashed = await bcrypt.hash(data.password, 10)
  const otp = generateOtp()

  await setCache(`otp:register:${data.email}`, otp, OTP_TTL)

  const user = await userRepository.create({
    name: data.name,
    email: data.email,
    password: hashed,
  })

  await sendMail(
    data.email,
    "Verify your account",
    otpEmailTemplate(otp, "verify your account")
  )

  return { userId: user._id }
}

export const verifyAccount = async (data: VerifyAccountDto) => {
  const stored = await getCache<string>(`otp:register:${data.email}`)
  if (!stored || stored !== data.otp) throw new AppError("Invalid or expired OTP", 400)

  const user = await userRepository.findByEmail(data.email)
  if (!user) throw new AppError("User not found", 404)
  if (user.isVerified) throw new AppError("Account already verified", 400)

  await userRepository.updateById(user.id, { isVerified: true })
  await deleteCache(`otp:register:${data.email}`)

  return true
}

export const resendOtp = async (email: string) => {
  const user = await userRepository.findByEmail(email)
  if (!user) throw new AppError("User not found", 404)
  if (user.isVerified) throw new AppError("Account already verified", 400)

  const otp = generateOtp()
  await setCache(`otp:register:${email}`, otp, OTP_TTL)

  await sendMail(email, "Resend OTP", otpEmailTemplate(otp, "verify your account"))

  return true
}

export const login = async (data: LoginDto) => {
  const user = await userRepository.findByEmail(data.email)
  if (!user) throw new AppError("Invalid credentials", 401)
  if (!user.isVerified) throw new AppError("Please verify your account first", 403)
  if (user.isBanned) throw new AppError("Account is banned", 403)

  const valid = await bcrypt.compare(data.password, user.password)
  if (!valid) throw new AppError("Invalid credentials", 401)

  const tokens = generateTokens(user.id)
  await setCache(`refresh:${user.id}`, tokens.refreshToken, 60 * 60 * 24 * 7)

  return tokens
}

export const forgotPassword = async (email: string) => {
  const user = await userRepository.findByEmail(email)
  if (!user) throw new AppError("User not found", 404)

  const otp = generateOtp()
  await setCache(`otp:reset:${email}`, otp, OTP_TTL)

  await sendMail(email, "Reset your password", otpEmailTemplate(otp, "reset your password"))

  return true
}

export const resetPassword = async (data: ResetPasswordDto) => {
  const stored = await getCache<string>(`otp:reset:${data.email}`)
  if (!stored || stored !== data.otp) throw new AppError("Invalid or expired OTP", 400)

  const user = await userRepository.findByEmail(data.email)
  if (!user) throw new AppError("User not found", 404)

  const hashed = await bcrypt.hash(data.newPassword, 10)
  await userRepository.updateById(user.id, {
    password: hashed,
    passwordChangedAt: new Date(),
  })
  await deleteCache(`otp:reset:${data.email}`)

  return true
}

export const refreshTokens = async (userId: string, token: string) => {
  const stored = await getCache<string>(`refresh:${userId}`)
  if (!stored || stored !== token) throw new AppError("Invalid refresh token", 401)

  const tokens = generateTokens(userId)
  await setCache(`refresh:${userId}`, tokens.refreshToken, 60 * 60 * 24 * 7)
  return tokens
}

export const logout = async (userId: string) => {
  await deleteCache(`refresh:${userId}`)
  return true
}
