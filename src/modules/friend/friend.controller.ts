import { Request, Response, NextFunction } from "express"
import * as friendService from "./friend.service"

export const sendRequest = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const request = await friendService.sendRequest(req.user!.id, req.params.userId)
    res.status(201).json({ status: "success", data: request })
  } catch (err) { next(err) }
}

export const acceptRequest = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await friendService.acceptRequest(req.user!.id, req.params.requestId)
    res.json({ status: "success", message: "Friend request accepted" })
  } catch (err) { next(err) }
}

export const declineRequest = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await friendService.declineRequest(req.user!.id, req.params.requestId)
    res.json({ status: "success", message: "Friend request declined" })
  } catch (err) { next(err) }
}

export const cancelRequest = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await friendService.cancelRequest(req.user!.id, req.params.requestId)
    res.json({ status: "success", message: "Friend request cancelled" })
  } catch (err) { next(err) }
}

export const removeFriend = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await friendService.removeFriend(req.user!.id, req.params.friendId)
    res.json({ status: "success", message: "Friend removed" })
  } catch (err) { next(err) }
}

export const getPendingRequests = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const requests = await friendService.getPendingRequests(req.user!.id)
    res.json({ status: "success", data: requests })
  } catch (err) { next(err) }
}

export const getSentRequests = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const requests = await friendService.getSentRequests(req.user!.id)
    res.json({ status: "success", data: requests })
  } catch (err) { next(err) }
}
