import mongoose from "mongoose"
import AppError from "../../common/errors/AppError"
import postRepository from "./post.repository"
import * as reactionService from "../reaction/reaction.service"
import { CreatePostDto, AddReactionDto } from "./post.dto"
import { ReactionType } from "../reaction/reaction.model"
import { invalidateCache, cacheOrFetch } from "../../providers/cache.provider"

const toId = (id: string) => new mongoose.Types.ObjectId(id)

export const createPost = async (userId: string, data: CreatePostDto, imageUrl?: string) => {
  const post = await postRepository.create({
    userId: toId(userId),
    content: data.content,
    privacy: data.privacy,
    images: imageUrl ? [imageUrl] : [],
  })
  await invalidateCache(`feed:${userId}`)
  return post
}

export const getFeed = async (userId: string, friendIds: string[], page = 1, limit = 10) => {
  return cacheOrFetch(
    `feed:${userId}:${page}`,
    () => postRepository.getFeed(userId, friendIds, page, limit),
    60
  )
}

export const getUserPosts = async (userId: string) => {
  return cacheOrFetch(
    `posts:${userId}`,
    () => postRepository.getUserPosts(userId),
    120
  )
}

export const deletePost = async (userId: string, postId: string) => {
  const post = await postRepository.findById(postId)
  if (!post) throw new AppError("Post not found", 404)
  if (post.userId.toString() !== userId) throw new AppError("Unauthorized", 403)
  await postRepository.deleteById(postId)
  await invalidateCache(`posts:${userId}`)
  await invalidateCache(`feed:${userId}`)
  return true
}

export const reactToPost = async (userId: string, postId: string, data: AddReactionDto) => {
  const post = await postRepository.findById(postId)
  if (!post) throw new AppError("Post not found", 404)
  return reactionService.addOrUpdateReaction(userId, postId, "post", data.type as ReactionType)
}

export const getPostReactions = async (postId: string) => {
  return reactionService.getReactions(postId, "post")
}
