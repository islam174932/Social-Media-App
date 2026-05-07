import mongoose, { Document, Schema } from "mongoose"

export interface IFriendRequest extends Document {
  sender: mongoose.Types.ObjectId
  receiver: mongoose.Types.ObjectId
  status: "pending" | "accepted" | "declined"
  createdAt: Date
  updatedAt: Date
}

const friendRequestSchema = new Schema<IFriendRequest>(
  {
    sender: { type: Schema.Types.ObjectId, ref: "User", required: true },
    receiver: { type: Schema.Types.ObjectId, ref: "User", required: true },
    status: {
      type: String,
      enum: ["pending", "accepted", "declined"],
      default: "pending",
    },
  },
  { timestamps: true }
)

friendRequestSchema.index({ sender: 1, receiver: 1 }, { unique: true })

const FriendRequest = mongoose.model<IFriendRequest>("FriendRequest", friendRequestSchema)
export default FriendRequest
