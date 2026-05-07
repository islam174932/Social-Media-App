import AppError from "../../common/errors/AppError"
import userRepository from "./user.repository"
import { UpdateProfileDto } from "./user.dto"
import { cacheOrFetch, invalidateCache } from "../../providers/cache.provider"

export const getProfile = async (userId: string) => {
  return cacheOrFetch(
    `user:${userId}`,
    async () => {
      const user = await userRepository.findWithFriends(userId)
      if (!user) throw new AppError("User not found", 404)
      return user
    },
    120
  )
}

export const updateProfile = async (
  userId: string,
  data: UpdateProfileDto,
  profilePicture?: string,
  coverPicture?: string
) => {
  const updates: Record<string, unknown> = { ...data }
  if (profilePicture) updates.profilePicture = profilePicture
  if (coverPicture) updates.coverPicture = coverPicture

  const user = await userRepository.updateById(userId, updates)
  if (!user) throw new AppError("User not found", 404)

  await invalidateCache(`user:${userId}`)
  return user
}

export const searchUsers = async (query: string) => {
  if (!query || query.trim().length < 2) throw new AppError("Query too short", 400)
  return userRepository.find({
    $or: [
      { name: { $regex: query, $options: "i" } },
      { email: { $regex: query, $options: "i" } },
    ],
    isVerified: true,
  })
}

export const getFriends = async (userId: string) => {
  return cacheOrFetch(
    `friends:${userId}`,
    async () => {
      const user = await userRepository.findWithFriends(userId)
      if (!user) throw new AppError("User not found", 404)
      return user.friends
    },
    120
  )
}
