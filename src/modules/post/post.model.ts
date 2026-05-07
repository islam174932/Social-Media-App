import mongoose, { Document, Schema } from "mongoose"

export type ReactionType = "like" | "love" | "haha" | "sad" | "angry"

export interface IPost extends Document {
  userId: mongoose.Types.ObjectId
  content: string
  images: string[]
  privacy: "public" | "friends" | "private"
  createdAt: Date
  updatedAt: Date
}

const postSchema = new Schema<IPost>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    content: { type: String, required: true, maxlength: 2000 },
    images: [{ type: String }],
    privacy: {
      type: String,
      enum: ["public", "friends", "private"],
      default: "public",
    },
  },
  { timestamps: true }
)

postSchema.index({ userId: 1, createdAt: -1 })

const Post = mongoose.model<IPost>("Post", postSchema)
export default Post
