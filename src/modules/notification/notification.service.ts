import Notification, { NotificationType } from "./notification.model"
import { setCache, getCache, deleteCache } from "../../providers/redis.provider"

interface CreateNotificationParams {
  recipient: string
  sender: string
  type: NotificationType
  message: string
  referenceId?: string
  referenceModel?: "Post" | "Comment" | "FriendRequest"
}

export const createNotification = async (params: CreateNotificationParams) => {
  if (params.recipient === params.sender) return null

  const notification = await Notification.create({
    recipient: params.recipient,
    sender: params.sender,
    type: params.type,
    message: params.message,
    referenceId: params.referenceId,
    referenceModel: params.referenceModel,
  })

  await deleteCache(`notifications:${params.recipient}`)

  return notification
}

export const getUserNotifications = async (userId: string, page = 1, limit = 20) => {
  const cacheKey = `notifications:${userId}:${page}`
  const cached = await getCache(cacheKey)
  if (cached) return cached

  const skip = (page - 1) * limit
  const notifications = await Notification.find({ recipient: userId })
    .populate("sender", "name profilePicture")
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)

  await setCache(cacheKey, notifications, 60)
  return notifications
}

export const markAsRead = async (userId: string, notificationId: string) => {
  const notification = await Notification.findOneAndUpdate(
    { _id: notificationId, recipient: userId },
    { isRead: true },
    { new: true }
  )
  await deleteCache(`notifications:${userId}`)
  return notification
}

export const markAllAsRead = async (userId: string) => {
  await Notification.updateMany({ recipient: userId, isRead: false }, { isRead: true })
  await deleteCache(`notifications:${userId}`)
  return true
}

export const getUnreadCount = async (userId: string) => {
  const cacheKey = `notifications:unread:${userId}`
  const cached = await getCache<number>(cacheKey)
  if (cached !== null) return cached

  const count = await Notification.countDocuments({ recipient: userId, isRead: false })
  await setCache(cacheKey, count, 30)
  return count
}

export const deleteNotification = async (userId: string, notificationId: string) => {
  await Notification.findOneAndDelete({ _id: notificationId, recipient: userId })
  await deleteCache(`notifications:${userId}`)
  return true
}
