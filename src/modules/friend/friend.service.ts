import mongoose from "mongoose"
import AppError from "../../common/errors/AppError"
import friendRepository from "./friend.repository"
import userRepository from "../user/user.repository"

const toId = (id: string) => new mongoose.Types.ObjectId(id)

export const sendRequest = async (senderId: string, receiverId: string) => {
  if (senderId === receiverId) throw new AppError("Cannot send request to yourself", 400)

  const receiver = await userRepository.findById(receiverId)
  if (!receiver) throw new AppError("User not found", 404)

  const alreadyFriends = await userRepository.isFriend(senderId, receiverId)
  if (alreadyFriends) throw new AppError("Already friends", 400)

  const existing = await friendRepository.findAnyRequest(senderId, receiverId)
  if (existing) {
    if (existing.status === "pending") throw new AppError("Request already exists", 400)
    if (existing.status === "accepted") throw new AppError("Already friends", 400)
    await friendRepository.deleteById(existing.id)
  }

  return friendRepository.create({ sender: toId(senderId), receiver: toId(receiverId) })
}

export const acceptRequest = async (userId: string, requestId: string) => {
  const request = await friendRepository.findById(requestId)
  if (!request) throw new AppError("Request not found", 404)
  if (request.receiver.toString() !== userId) throw new AppError("Unauthorized", 403)
  if (request.status !== "pending") throw new AppError("Request is not pending", 400)

  await friendRepository.updateById(requestId, { status: "accepted" })
  await userRepository.addFriend(request.sender.toString(), request.receiver.toString())

  return true
}

export const declineRequest = async (userId: string, requestId: string) => {
  const request = await friendRepository.findById(requestId)
  if (!request) throw new AppError("Request not found", 404)
  if (request.receiver.toString() !== userId) throw new AppError("Unauthorized", 403)
  if (request.status !== "pending") throw new AppError("Request is not pending", 400)

  await friendRepository.updateById(requestId, { status: "declined" })
  return true
}

export const cancelRequest = async (userId: string, requestId: string) => {
  const request = await friendRepository.findById(requestId)
  if (!request) throw new AppError("Request not found", 404)
  if (request.sender.toString() !== userId) throw new AppError("Unauthorized", 403)
  if (request.status !== "pending") throw new AppError("Cannot cancel a non-pending request", 400)

  await friendRepository.deleteById(requestId)
  return true
}

export const removeFriend = async (userId: string, friendId: string) => {
  const areFriends = await userRepository.isFriend(userId, friendId)
  if (!areFriends) throw new AppError("Not friends", 400)

  await userRepository.removeFriend(userId, friendId)

  const request = await friendRepository.findAnyRequest(userId, friendId)
  if (request) await friendRepository.deleteById(request.id)

  return true
}

export const getPendingRequests = async (userId: string) => {
  return friendRepository.getPendingRequests(userId)
}

export const getSentRequests = async (userId: string) => {
  return friendRepository.getSentRequests(userId)
}
