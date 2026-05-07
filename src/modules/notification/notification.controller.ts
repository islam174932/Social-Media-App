import { Request, Response, NextFunction } from "express"
import * as notificationService from "./notification.service"

export const getNotifications = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query.page) || 1
    const limit = Number(req.query.limit) || 20
    const notifications = await notificationService.getUserNotifications(req.user!.id, page, limit)
    res.json({ status: "success", data: notifications })
  } catch (err) { next(err) }
}

export const markAsRead = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const notification = await notificationService.markAsRead(req.user!.id, req.params.id)
    res.json({ status: "success", data: notification })
  } catch (err) { next(err) }
}

export const markAllAsRead = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await notificationService.markAllAsRead(req.user!.id)
    res.json({ status: "success", message: "All notifications marked as read" })
  } catch (err) { next(err) }
}

export const getUnreadCount = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const count = await notificationService.getUnreadCount(req.user!.id)
    res.json({ status: "success", data: { count } })
  } catch (err) { next(err) }
}

export const deleteNotification = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await notificationService.deleteNotification(req.user!.id, req.params.id)
    res.json({ status: "success", message: "Notification deleted" })
  } catch (err) { next(err) }
}
