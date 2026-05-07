import { Router } from "express"
import * as commentController from "./comment.controller"
import authMiddleware from "../../middleware/auth.middleware"
import validate from "../../middleware/validate.middleware"
import { createCommentDto, addCommentReactionDto } from "./comment.dto"

const commentRouter = Router({ mergeParams: true })

commentRouter.use(authMiddleware)

commentRouter.post("/", validate(createCommentDto), commentController.createComment)
commentRouter.get("/", commentController.getPostComments)
commentRouter.get("/:commentId/replies", commentController.getReplies)
commentRouter.delete("/:commentId", commentController.deleteComment)
commentRouter.post("/:commentId/react", validate(addCommentReactionDto), commentController.reactToComment)
commentRouter.get("/:commentId/reactions", commentController.getCommentReactions)

export default commentRouter
