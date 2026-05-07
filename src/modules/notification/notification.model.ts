import mongoose, { Document, Schema } from "mongoose"

export type NotificationType =
  | "friend_request"
  | "friend_accept"
  | "post_reaction"
  | "comment"
  | "comment_reaction"
  | "mention"

export interface INotification extends Document {
  recipient: mongoose.Types.ObjectId
  sender: mongoose.Types.ObjectId
  type: NotificationType
  message: string
  referenceId?: mongoose.Types.ObjectId
  referenceModel?: "Post" | "Comment" | "FriendRequest"
  isRead: boolean
  createdAt: Date
}

const notificationSchema = new Schema<INotification>(
  {
    recipient: { type: Schema.Types.ObjectId, ref: "User", required: true },
    sender: { type: Schema.Types.ObjectId, ref: "User", required: true },
    type: {
      type: String,
      enum: [
        "friend_request",
        "friend_accept",
        "post_reaction",
        "comment",
        "comment_reaction",
        "mention",
      ],
      required: true,
    },
    message: { type: String, required: true },
    referenceId: { type: Schema.Types.ObjectId },
    referenceModel: { type: String, enum: ["Post", "Comment", "FriendRequest"] },
    isRead: { type: Boolean, default: false },
  },
  { timestamps: true }
)

notificationSchema.index({ recipient: 1, isRead: 1, createdAt: -1 })

const Notification = mongoose.model<INotification>("Notification", notificationSchema)
export default Notification
