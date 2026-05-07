import mongoose from "mongoose"
import reactionRepository from "./reaction.repository"
import { ReactionType } from "./reaction.model"

const toId = (id: string) => new mongoose.Types.ObjectId(id)

export const addOrUpdateReaction = async (
  userId: string,
  targetId: string,
  targetType: "post" | "comment",
  type: ReactionType
) => {
  const existing = await reactionRepository.findUserReaction(userId, targetId, targetType)

  if (existing) {
    if (existing.type === type) {
      await reactionRepository.deleteById(existing.id)
      return { action: "removed" }
    }
    const updated = await reactionRepository.updateById(existing.id, { type })
    return { action: "updated", reaction: updated }
  }

  const reaction = await reactionRepository.create({
    userId: toId(userId),
    targetId: toId(targetId),
    targetType,
    type,
  })
  return { action: "added", reaction }
}

export const getReactions = async (targetId: string, targetType: "post" | "comment") => {
  return reactionRepository.countByTarget(targetId, targetType)
}
