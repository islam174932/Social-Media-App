import BaseRepository from "../../common/abstract/repository.abstract"
import Post, { IPost } from "./post.model"

class PostRepository extends BaseRepository<IPost> {
  constructor() {
    super(Post)
  }

  async getFeed(userId: string, friendIds: string[], page: number, limit: number) {
    const skip = (page - 1) * limit
    return this.model
      .find({
        $or: [
          { userId, privacy: { $in: ["public", "friends", "private"] } },
          { userId: { $in: friendIds }, privacy: { $in: ["public", "friends"] } },
          { privacy: "public" },
        ],
      })
      .populate("userId", "name profilePicture")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
  }

  async getUserPosts(userId: string) {
    return this.model
      .find({ userId })
      .populate("userId", "name profilePicture")
      .sort({ createdAt: -1 })
  }
}

export default new PostRepository()
