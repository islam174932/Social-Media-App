import mongoose, { Document, Schema } from "mongoose"

export type ReactionType = "like" | "love" | "haha" | "sad" | "angry"

export interface IReaction extends Document {
  userId: mongoose.Types.ObjectId
  targetId: mongoose.Types.ObjectId
  targetType: "post" | "comment"
  type: ReactionType
  createdAt: Date
}

const reactionSchema = new Schema<IReaction>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    targetId: { type: Schema.Types.ObjectId, required: true },
    targetType: { type: String, enum: ["post", "comment"], required: true },
    type: {
      type: String,
      enum: ["like", "love", "haha", "sad", "angry"],
      required: true,
    },
  },
  { timestamps: true }
)

reactionSchema.index({ userId: 1, targetId: 1, targetType: 1 }, { unique: true })

const Reaction = mongoose.model<IReaction>("Reaction", reactionSchema)
export default Reaction
