import { Router } from "express"
import * as notificationController from "./notification.controller"
import authMiddleware from "../../middleware/auth.middleware"

const notificationRouter = Router()

notificationRouter.use(authMiddleware)

notificationRouter.get("/", notificationController.getNotifications)
notificationRouter.get("/unread-count", notificationController.getUnreadCount)
notificationRouter.patch("/:id/read", notificationController.markAsRead)
notificationRouter.patch("/read-all", notificationController.markAllAsRead)
notificationRouter.delete("/:id", notificationController.deleteNotification)

export default notificationRouter
