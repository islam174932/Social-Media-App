import express from "express"
import morgan from "morgan"
import authRouter from "./modules/auth/auth.routes"
import userRouter from "./modules/user/user.routes"
import postRouter from "./modules/post/post.routes"
import commentRouter from "./modules/comment/comment.routes"
import friendRouter from "./modules/friend/friend.routes"
import assetsRouter from "./modules/assets/assets.routes"
import notificationRouter from "./modules/notification/notification.routes"
import globalErrorHandler from "./common/errors/globalErrorHandler"
import AppError from "./common/errors/AppError"

const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(morgan("dev"))

app.use("/api/auth", authRouter)
app.use("/api/users", userRouter)
app.use("/api/posts", postRouter)
app.use("/api/posts/:postId/comments", commentRouter)
app.use("/api/friends", friendRouter)
app.use("/api/assets", assetsRouter)
app.use("/api/notifications", notificationRouter)

app.all("*", (req, res, next) => {
  next(new AppError(`Route ${req.originalUrl} not found`, 404))
})

app.use(globalErrorHandler)

export default app
