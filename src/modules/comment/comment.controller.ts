import { Request, Response, NextFunction } from "express"
import * as commentService from "./comment.service"

export const createComment = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const comment = await commentService.createComment(req.user!.id, {
      ...req.body,
      postId: req.params.postId,
    })
    res.status(201).json({ status: "success", data: comment })
  } catch (err) { next(err) }
}

export const getPostComments = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const comments = await commentService.getPostComments(req.params.postId)
    res.json({ status: "success", data: comments })
  } catch (err) { next(err) }
}

export const getReplies = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const replies = await commentService.getReplies(req.params.commentId)
    res.json({ status: "success", data: replies })
  } catch (err) { next(err) }
}

export const deleteComment = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await commentService.deleteComment(req.user!.id, req.params.commentId)
    res.json({ status: "success", message: "Comment deleted" })
  } catch (err) { next(err) }
}

export const reactToComment = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await commentService.reactToComment(
      req.user!.id,
      req.params.commentId,
      req.body
    )
    res.json({ status: "success", data: result })
  } catch (err) { next(err) }
}

export const getCommentReactions = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const reactions = await commentService.getCommentReactions(req.params.commentId)
    res.json({ status: "success", data: reactions })
  } catch (err) { next(err) }
}
