require("dotenv").config()

let passed = 0
let failed = 0

const assert = (label, condition) => {
  if (condition) { console.log(`  ✅ ${label}`); passed++ }
  else { console.log(`  ❌ FAIL: ${label}`); failed++ }
}

const section = (title) => console.log(`\n── ${title} ──`)

section("1. AppError")
const { default: AppError } = require("./dist/common/errors/AppError")
const err = new AppError("Not found", 404)
assert("message is set", err.message === "Not found")
assert("statusCode is 404", err.statusCode === 404)
assert("isOperational is true", err.isOperational === true)
assert("instanceof Error", err instanceof Error)
assert("instanceof AppError", err instanceof AppError)

section("2. Auth DTOs - Zod Validation")
const authDtos = require("./dist/modules/auth/auth.dto")
const r1 = authDtos.registerDto.safeParse({ name: "Ahmed", email: "a@b.com", password: "pass123" })
assert("register: valid input passes", r1.success)
const r2 = authDtos.registerDto.safeParse({ email: "notanemail", password: "12" })
assert("register: invalid (no name, bad email, short pass) fails", !r2.success)
const r3 = authDtos.loginDto.safeParse({ email: "a@b.com", password: "pass123" })
assert("login: valid input passes", r3.success)
const r4 = authDtos.loginDto.safeParse({ email: "bad", password: "" })
assert("login: invalid input fails", !r4.success)
const r5 = authDtos.verifyAccountDto.safeParse({ email: "a@b.com", otp: "123456" })
assert("verify: valid 6-digit OTP passes", r5.success)
const r6 = authDtos.verifyAccountDto.safeParse({ email: "a@b.com", otp: "123" })
assert("verify: short OTP fails", !r6.success)
const r7 = authDtos.resetPasswordDto.safeParse({ email: "a@b.com", otp: "123456", newPassword: "newpass1" })
assert("reset password: valid input passes", r7.success)
const r8 = authDtos.resendOtpDto.safeParse({ email: "a@b.com" })
assert("resend otp: valid input passes", r8.success)
const r9 = authDtos.forgotPasswordDto.safeParse({ email: "a@b.com" })
assert("forgot password: valid input passes", r9.success)

section("3. Post DTOs")
const postDtos = require("./dist/modules/post/post.dto")
const p1 = postDtos.createPostDto.safeParse({ content: "Hello world" })
assert("create post: valid (default privacy)", p1.success)
assert("create post: default privacy is public", p1.success && p1.data.privacy === "public")
const p2 = postDtos.createPostDto.safeParse({ content: "Hi", privacy: "friends" })
assert("create post: friends privacy valid", p2.success)
const p3 = postDtos.createPostDto.safeParse({ content: "", privacy: "public" })
assert("create post: empty content fails", !p3.success)
const p4 = postDtos.addReactionDto.safeParse({ type: "like" })
assert("reaction: like is valid", p4.success)
const p5 = postDtos.addReactionDto.safeParse({ type: "love" })
assert("reaction: love is valid", p5.success)
const p6 = postDtos.addReactionDto.safeParse({ type: "invalid_type" })
assert("reaction: invalid type fails", !p6.success)

section("4. Comment DTOs")
const commentDtos = require("./dist/modules/comment/comment.dto")
const c1 = commentDtos.createCommentDto.safeParse({ content: "Nice!", postId: "abc123" })
assert("comment: valid (no parent)", c1.success)
const c2 = commentDtos.createCommentDto.safeParse({ content: "Reply", postId: "abc123", parentId: "def456" })
assert("comment: valid (with parentId)", c2.success)
const c3 = commentDtos.createCommentDto.safeParse({ content: "", postId: "abc123" })
assert("comment: empty content fails", !c3.success)
const c4 = commentDtos.createCommentDto.safeParse({ content: "No post" })
assert("comment: missing postId fails", !c4.success)

section("5. User DTO")
const userDto = require("./dist/modules/user/user.dto")
const u1 = userDto.updateProfileDto.safeParse({ name: "Ahmed Ali" })
assert("update profile: name only valid", u1.success)
const u2 = userDto.updateProfileDto.safeParse({ bio: "Developer" })
assert("update profile: bio only valid", u2.success)
const u3 = userDto.updateProfileDto.safeParse({})
assert("update profile: empty body valid (all optional)", u3.success)
const u4 = userDto.updateProfileDto.safeParse({ bio: "a".repeat(201) })
assert("update profile: bio too long fails", !u4.success)
const u5 = userDto.updateProfileDto.safeParse({ name: "A" })
assert("update profile: name too short fails", !u5.success)

section("6. Validate Middleware")
const { default: validate } = require("./dist/middleware/validate.middleware")
const schema = authDtos.registerDto
const mw = validate(schema)
let capturedError = undefined
const mockRes = { status: () => mockRes, json: () => mockRes }
mw({ body: { name: "Test", email: "t@t.com", password: "pass123" }, params: {}, query: {} }, mockRes, (e) => { capturedError = e ?? null })
assert("validate: valid body calls next with no error", capturedError === null)
capturedError = undefined
mw({ body: { email: "bad" }, params: {}, query: {} }, mockRes, (e) => { capturedError = e ?? null })
let statusSent, bodySent
const mockRes2 = { status(c) { statusSent = c; return this }, json(b) { bodySent = b; return this } }
mw({ body: { email: "bad" }, params: {}, query: {} }, mockRes2, (e) => {})
assert("validate: invalid body returns 400 status", statusSent === 400)

section("7. Abstract Repository")
const { default: BaseRepository } = require("./dist/common/abstract/repository.abstract")
const proto = BaseRepository.prototype
assert("has findById", typeof proto.findById === "function")
assert("has findOne", typeof proto.findOne === "function")
assert("has find", typeof proto.find === "function")
assert("has create", typeof proto.create === "function")
assert("has updateById", typeof proto.updateById === "function")
assert("has deleteById", typeof proto.deleteById === "function")
assert("has count", typeof proto.count === "function")

section("8. User Repository")
const userRepo = require("./dist/modules/user/user.repository").default
assert("instance is exported", !!userRepo)
assert("has findByEmail", typeof userRepo.findByEmail === "function")
assert("has findWithFriends", typeof userRepo.findWithFriends === "function")
assert("has addFriend", typeof userRepo.addFriend === "function")
assert("has removeFriend", typeof userRepo.removeFriend === "function")
assert("has isFriend", typeof userRepo.isFriend === "function")

section("9. Auth Service")
const authService = require("./dist/modules/auth/auth.service")
assert("register exists", typeof authService.register === "function")
assert("verifyAccount exists", typeof authService.verifyAccount === "function")
assert("resendOtp exists", typeof authService.resendOtp === "function")
assert("login exists", typeof authService.login === "function")
assert("forgotPassword exists", typeof authService.forgotPassword === "function")
assert("resetPassword exists", typeof authService.resetPassword === "function")
assert("refreshTokens exists", typeof authService.refreshTokens === "function")
assert("logout exists", typeof authService.logout === "function")

section("10. Post Service")
const postService = require("./dist/modules/post/post.service")
assert("createPost exists", typeof postService.createPost === "function")
assert("getFeed exists", typeof postService.getFeed === "function")
assert("getUserPosts exists", typeof postService.getUserPosts === "function")
assert("deletePost exists", typeof postService.deletePost === "function")
assert("reactToPost exists", typeof postService.reactToPost === "function")
assert("getPostReactions exists", typeof postService.getPostReactions === "function")

section("11. Comment Service")
const commentService = require("./dist/modules/comment/comment.service")
assert("createComment exists", typeof commentService.createComment === "function")
assert("getPostComments exists", typeof commentService.getPostComments === "function")
assert("getReplies exists", typeof commentService.getReplies === "function")
assert("deleteComment exists", typeof commentService.deleteComment === "function")
assert("reactToComment exists", typeof commentService.reactToComment === "function")
assert("getCommentReactions exists", typeof commentService.getCommentReactions === "function")

section("12. Friend Service")
const friendService = require("./dist/modules/friend/friend.service")
assert("sendRequest exists", typeof friendService.sendRequest === "function")
assert("acceptRequest exists", typeof friendService.acceptRequest === "function")
assert("declineRequest exists", typeof friendService.declineRequest === "function")
assert("cancelRequest exists", typeof friendService.cancelRequest === "function")
assert("removeFriend exists", typeof friendService.removeFriend === "function")
assert("getPendingRequests exists", typeof friendService.getPendingRequests === "function")
assert("getSentRequests exists", typeof friendService.getSentRequests === "function")

section("13. Reaction Service")
const reactionService = require("./dist/modules/reaction/reaction.service")
assert("addOrUpdateReaction exists", typeof reactionService.addOrUpdateReaction === "function")
assert("getReactions exists", typeof reactionService.getReactions === "function")

section("14. Notification Service")
const notifService = require("./dist/modules/notification/notification.service")
assert("createNotification exists", typeof notifService.createNotification === "function")
assert("getUserNotifications exists", typeof notifService.getUserNotifications === "function")
assert("markAsRead exists", typeof notifService.markAsRead === "function")
assert("markAllAsRead exists", typeof notifService.markAllAsRead === "function")
assert("getUnreadCount exists", typeof notifService.getUnreadCount === "function")
assert("deleteNotification exists", typeof notifService.deleteNotification === "function")

section("15. Assets Service")
const assetsService = require("./dist/modules/assets/assets.service")
assert("uploadAsset exists", typeof assetsService.uploadAsset === "function")
assert("deleteAsset exists", typeof assetsService.deleteAsset === "function")
assert("getAsset exists", typeof assetsService.getAsset === "function")

section("16. Mail Provider")
const mailProvider = require("./dist/providers/mail.provider")
assert("sendMail exists", typeof mailProvider.sendMail === "function")
assert("otpEmailTemplate exists", typeof mailProvider.otpEmailTemplate === "function")
const html = mailProvider.otpEmailTemplate("654321", "reset your password")
assert("template includes OTP code", html.includes("654321"))
assert("template includes purpose text", html.includes("reset your password"))
assert("template is valid HTML", html.includes("<div") && html.includes("</div>"))

section("17. Redis Provider")
const redisProvider = require("./dist/providers/redis.provider")
assert("setCache exists", typeof redisProvider.setCache === "function")
assert("getCache exists", typeof redisProvider.getCache === "function")
assert("deleteCache exists", typeof redisProvider.deleteCache === "function")
assert("existsCache exists", typeof redisProvider.existsCache === "function")

section("18. Cache Provider")
const cacheProvider = require("./dist/providers/cache.provider")
assert("cacheOrFetch exists", typeof cacheProvider.cacheOrFetch === "function")
assert("invalidateCache exists", typeof cacheProvider.invalidateCache === "function")

section("19. S3 Provider")
const s3Provider = require("./dist/providers/s3.provider")
assert("uploadToS3 exists", typeof s3Provider.uploadToS3 === "function")
assert("deleteFromS3 exists", typeof s3Provider.deleteFromS3 === "function")
assert("getSignedFileUrl exists", typeof s3Provider.getSignedFileUrl === "function")

section("20. All Routers exported")
const authRouter = require("./dist/modules/auth/auth.routes").default
const userRouter = require("./dist/modules/user/user.routes").default
const postRouter = require("./dist/modules/post/post.routes").default
const commentRouter = require("./dist/modules/comment/comment.routes").default
const friendRouter = require("./dist/modules/friend/friend.routes").default
const assetsRouter = require("./dist/modules/assets/assets.routes").default
const notifRouter = require("./dist/modules/notification/notification.routes").default
assert("auth router", typeof authRouter === "function")
assert("user router", typeof userRouter === "function")
assert("post router", typeof postRouter === "function")
assert("comment router", typeof commentRouter === "function")
assert("friend router", typeof friendRouter === "function")
assert("assets router", typeof assetsRouter === "function")
assert("notification router", typeof notifRouter === "function")

section("21. Express App")
const app = require("./dist/app").default
assert("app exported", !!app)
assert("app is Express instance", typeof app === "function")

section("22. Error Class Types")
const err404 = new AppError("Not found", 404)
const err500 = new AppError("Server error", 500)
const err401 = new AppError("Unauthorized", 401)
assert("404 error correct", err404.statusCode === 404 && err404.message === "Not found")
assert("500 error correct", err500.statusCode === 500 && err500.message === "Server error")
assert("401 error correct", err401.statusCode === 401 && err401.message === "Unauthorized")
assert("all are operational", err404.isOperational && err500.isOperational && err401.isOperational)

console.log("\n══════════════════════════════════════")
console.log(`  Results: ${passed} passed, ${failed} failed`)
console.log(`  Total: ${passed + failed} assertions`)
if (failed === 0) console.log("  ALL TESTS PASSED ✅")
else console.log(`  ${failed} TEST(S) FAILED ❌`)
console.log("══════════════════════════════════════")
process.exit(failed > 0 ? 1 : 0)
