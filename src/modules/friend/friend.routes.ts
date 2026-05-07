import { Router } from "express"
import * as friendController from "./friend.controller"
import authMiddleware from "../../middleware/auth.middleware"

const friendRouter = Router()

friendRouter.use(authMiddleware)

friendRouter.post("/request/:userId", friendController.sendRequest)
friendRouter.patch("/request/:requestId/accept", friendController.acceptRequest)
friendRouter.patch("/request/:requestId/decline", friendController.declineRequest)
friendRouter.delete("/request/:requestId/cancel", friendController.cancelRequest)
friendRouter.delete("/:friendId", friendController.removeFriend)
friendRouter.get("/requests/pending", friendController.getPendingRequests)
friendRouter.get("/requests/sent", friendController.getSentRequests)

export default friendRouter
