import { IUser } from "../../modules/user/user.model"

declare global {
  namespace Express {
    interface Request {
      user?: IUser
      fileUrl?: string
      fileKey?: string
    }
  }
}

export {}
