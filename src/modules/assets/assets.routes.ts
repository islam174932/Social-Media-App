import { Router } from "express"
import * as assetsController from "./assets.controller"
import authMiddleware from "../../middleware/auth.middleware"
import { upload } from "../../middleware/multer.middleware"

const assetsRouter = Router()

assetsRouter.use(authMiddleware)

assetsRouter.post("/upload", upload.single("file"), assetsController.uploadAsset)
assetsRouter.delete("/", assetsController.deleteAsset)
assetsRouter.get("/", assetsController.getAsset)

export default assetsRouter
