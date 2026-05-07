import { Request, Response, NextFunction } from "express"
import * as postService from "./post.service"

export const createPost = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const post = await postService.createPost(req.user!.id, req.body, req.fileUrl)
    res.status(201).json({ status: "success", data: post })
  } catch (err) { next(err) }
}

export const getFeed = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = req.user!
    const friendIds = user.friends.map((f) => f.toString())
    const page = Number(req.query.page) || 1
    const limit = Number(req.query.limit) || 10
    const feed = await postService.getFeed(user.id, friendIds, page, limit)
    res.json({ status: "success", data: feed })
  } catch (err) { next(err) }
}

export const getUserPosts = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const posts = await postService.getUserPosts(req.params.userId)
    res.json({ status: "success", data: posts })
  } catch (err) { next(err) }
}

export const deletePost = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await postService.deletePost(req.user!.id, req.params.postId)
    res.json({ status: "success", message: "Post deleted" })
  } catch (err) { next(err) }
}

export const reactToPost = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await postService.reactToPost(req.user!.id, req.params.postId, req.body)
    res.json({ status: "success", data: result })
  } catch (err) { next(err) }
}

export const getPostReactions = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const reactions = await postService.getPostReactions(req.params.postId)
    res.json({ status: "success", data: reactions })
  } catch (err) { next(err) }
}
