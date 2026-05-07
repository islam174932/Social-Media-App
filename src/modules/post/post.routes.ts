import { Router } from "express"
import * as postController from "./post.controller"
import authMiddleware from "../../middleware/auth.middleware"
import validate from "../../middleware/validate.middleware"
import { createPostDto, addReactionDto } from "./post.dto"

const postRouter = Router()

postRouter.use(authMiddleware)

postRouter.post("/", validate(createPostDto), postController.createPost)
postRouter.get("/feed", postController.getFeed)
postRouter.get("/user/:userId", postController.getUserPosts)
postRouter.delete("/:postId", postController.deletePost)
postRouter.post("/:postId/react", validate(addReactionDto), postController.reactToPost)
postRouter.get("/:postId/reactions", postController.getPostReactions)

export default postRouter
