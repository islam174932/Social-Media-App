import mongoose, { Document, Schema, Query } from "mongoose"

export interface IComment extends Document {
  postId: mongoose.Types.ObjectId
  userId: mongoose.Types.ObjectId
  parentId?: mongoose.Types.ObjectId
  content: string
  isDeleted: boolean
  createdAt: Date
  updatedAt: Date
}

const commentSchema = new Schema<IComment>(
  {
    postId: { type: Schema.Types.ObjectId, ref: "Post", required: true },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    parentId: { type: Schema.Types.ObjectId, ref: "Comment", default: null },
    content: { type: String, required: true, maxlength: 1000 },
    isDeleted: { type: Boolean, default: false },
  },
  { timestamps: true }
)

commentSchema.index({ postId: 1, parentId: 1, createdAt: 1 })

commentSchema.pre<Query<IComment[], IComment>>("find", function () {
  this.where({ isDeleted: false })
})

commentSchema.pre<Query<IComment, IComment>>("findOne", function () {
  this.where({ isDeleted: false })
})

const Comment = mongoose.model<IComment>("Comment", commentSchema)
export default Comment
