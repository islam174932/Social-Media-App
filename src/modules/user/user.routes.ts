import { Router } from "express"
import * as userController from "./user.controller"
import authMiddleware from "../../middleware/auth.middleware"
import validate from "../../middleware/validate.middleware"
import { updateProfileDto } from "./user.dto"
import { upload } from "../../middleware/multer.middleware"
import { handleFileUpload } from "../../middleware/upload.middleware"

const userRouter = Router()

userRouter.use(authMiddleware)

userRouter.get("/search", userController.searchUsers)
userRouter.get("/me", userController.getProfile)
userRouter.get("/:userId", userController.getProfile)
userRouter.patch(
  "/me",
  upload.single("file"),
  handleFileUpload("profiles"),
  validate(updateProfileDto),
  userController.updateProfile
)
userRouter.get("/:userId/friends", userController.getFriends)

export default userRouter
