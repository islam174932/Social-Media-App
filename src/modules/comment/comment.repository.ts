import BaseRepository from "../../common/abstract/repository.abstract"
import Comment, { IComment } from "./comment.model"

class CommentRepository extends BaseRepository<IComment> {
  constructor() {
    super(Comment)
  }

  async getPostComments(postId: string) {
    return this.model
      .find({ postId, parentId: null })
      .populate("userId", "name profilePicture")
      .sort({ createdAt: 1 })
  }

  async getReplies(commentId: string) {
    return this.model
      .find({ parentId: commentId })
      .populate("userId", "name profilePicture")
      .sort({ createdAt: 1 })
  }

  async softDelete(commentId: string) {
    return this.model.findByIdAndUpdate(
      commentId,
      { isDeleted: true },
      { new: true }
    )
  }

  async findByIdRaw(commentId: string) {
    return this.model.findById(commentId)
  }
}

export default new CommentRepository()
