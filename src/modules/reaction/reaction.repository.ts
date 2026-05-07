import BaseRepository from "../../common/abstract/repository.abstract"
import Reaction, { IReaction, ReactionType } from "./reaction.model"

class ReactionRepository extends BaseRepository<IReaction> {
  constructor() {
    super(Reaction)
  }

  async findUserReaction(
    userId: string,
    targetId: string,
    targetType: "post" | "comment"
  ): Promise<IReaction | null> {
    return this.model.findOne({ userId, targetId, targetType })
  }

  async countByTarget(targetId: string, targetType: "post" | "comment") {
    return this.model.aggregate([
      { $match: { targetId: new (require("mongoose").Types.ObjectId)(targetId), targetType } },
      { $group: { _id: "$type", count: { $sum: 1 } } },
    ])
  }
}

export default new ReactionRepository()
