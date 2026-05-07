import BaseRepository from "../../common/abstract/repository.abstract"
import User, { IUser } from "./user.model"

class UserRepository extends BaseRepository<IUser> {
  constructor() {
    super(User)
  }

  async findByEmail(email: string): Promise<IUser | null> {
    return this.model.findOne({ email })
  }

  async findWithFriends(id: string): Promise<IUser | null> {
    return this.model.findById(id).populate("friends", "name profilePicture")
  }

  async addFriend(userId: string, friendId: string): Promise<void> {
    await this.model.findByIdAndUpdate(userId, {
      $addToSet: { friends: friendId },
    })
    await this.model.findByIdAndUpdate(friendId, {
      $addToSet: { friends: userId },
    })
  }

  async removeFriend(userId: string, friendId: string): Promise<void> {
    await this.model.findByIdAndUpdate(userId, {
      $pull: { friends: friendId },
    })
    await this.model.findByIdAndUpdate(friendId, {
      $pull: { friends: userId },
    })
  }

  async isFriend(userId: string, friendId: string): Promise<boolean> {
    const user = await this.model.findOne({
      _id: userId,
      friends: friendId,
    })
    return !!user
  }
}

export default new UserRepository()
