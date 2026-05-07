import { Request, Response, NextFunction } from "express"
import * as userService from "./user.service"

export const getProfile = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.params.userId || req.user!.id
    const user = await userService.getProfile(userId)
    res.json({ status: "success", data: user })
  } catch (err) { next(err) }
}

export const updateProfile = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const profilePicture = req.body.type === "profile" ? req.fileUrl : undefined
    const coverPicture = req.body.type === "cover" ? req.fileUrl : undefined
    const user = await userService.updateProfile(req.user!.id, req.body, profilePicture, coverPicture)
    res.json({ status: "success", data: user })
  } catch (err) { next(err) }
}

export const searchUsers = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await userService.searchUsers(req.query.q as string)
    res.json({ status: "success", data: users })
  } catch (err) { next(err) }
}

export const getFriends = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.params.userId || req.user!.id
    const friends = await userService.getFriends(userId)
    res.json({ status: "success", data: friends })
  } catch (err) { next(err) }
}
