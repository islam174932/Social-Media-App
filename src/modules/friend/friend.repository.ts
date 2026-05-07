import BaseRepository from "../../common/abstract/repository.abstract"
import FriendRequest, { IFriendRequest } from "./friend.model"

class FriendRepository extends BaseRepository<IFriendRequest> {
  constructor() {
    super(FriendRequest)
  }

  async findRequest(senderId: string, receiverId: string) {
    return this.model.findOne({ sender: senderId, receiver: receiverId })
  }

  async findAnyRequest(userId1: string, userId2: string) {
    return this.model.findOne({
      $or: [
        { sender: userId1, receiver: userId2 },
        { sender: userId2, receiver: userId1 },
      ],
    })
  }

  async getPendingRequests(userId: string) {
    return this.model
      .find({ receiver: userId, status: "pending" })
      .populate("sender", "name profilePicture")
  }

  async getSentRequests(userId: string) {
    return this.model
      .find({ sender: userId, status: "pending" })
      .populate("receiver", "name profilePicture")
  }
}

export default new FriendRepository()
