import mongoose from "mongoose"
import AppError from "../../common/errors/AppError"
import commentRepository from "./comment.repository"
import postRepository from "../post/post.repository"
import * as reactionService from "../reaction/reaction.service"
import { CreateCommentDto, AddCommentReactionDto } from "./comment.dto"
import { ReactionType } from "../reaction/reaction.model"

const toId = (id: string) => new mongoose.Types.ObjectId(id)

export const createComment = async (userId: string, data: CreateCommentDto) => {
  const post = await postRepository.findById(data.postId)
  if (!post) throw new AppError("Post not found", 404)

  if (data.parentId) {
    const parent = await commentRepository.findByIdRaw(data.parentId)
    if (!parent) throw new AppError("Parent comment not found", 404)
    if (parent.postId.toString() !== data.postId) {
      throw new AppError("Parent comment does not belong to this post", 400)
    }
  }

  return commentRepository.create({
    userId: toId(userId),
    postId: toId(data.postId),
    parentId: data.parentId ? toId(data.parentId) : undefined,
    content: data.content,
  })
}

export const getPostComments = async (postId: string) => {
  const post = await postRepository.findById(postId)
  if (!post) throw new AppError("Post not found", 404)
  return commentRepository.getPostComments(postId)
}

export const getReplies = async (commentId: string) => {
  return commentRepository.getReplies(commentId)
}

export const deleteComment = async (userId: string, commentId: string) => {
  const comment = await commentRepository.findByIdRaw(commentId)
  if (!comment) throw new AppError("Comment not found", 404)
  if (comment.userId.toString() !== userId) throw new AppError("Unauthorized", 403)
  await commentRepository.softDelete(commentId)
  return true
}

export const reactToComment = async (
  userId: string,
  commentId: string,
  data: AddCommentReactionDto
) => {
  const comment = await commentRepository.findByIdRaw(commentId)
  if (!comment) throw new AppError("Comment not found", 404)
  return reactionService.addOrUpdateReaction(userId, commentId, "comment", data.type as ReactionType)
}

export const getCommentReactions = async (commentId: string) => {
  return reactionService.getReactions(commentId, "comment")
}
