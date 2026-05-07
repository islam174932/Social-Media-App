import mongoose, { Document, Schema } from "mongoose"

export interface IUser extends Document {
  name: string
  email: string
  password: string
  profilePicture?: string
  coverPicture?: string
  bio?: string
  isVerified: boolean
  otp?: string
  otpExpiry?: Date
  otpAttempts: number
  isBanned: boolean
  passwordChangedAt?: Date
  friends: mongoose.Types.ObjectId[]
  createdAt: Date
  updatedAt: Date
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    profilePicture: { type: String },
    coverPicture: { type: String },
    bio: { type: String, maxlength: 200 },
    isVerified: { type: Boolean, default: false },
    otp: { type: String },
    otpExpiry: { type: Date },
    otpAttempts: { type: Number, default: 0 },
    isBanned: { type: Boolean, default: false },
    passwordChangedAt: { type: Date },
    friends: [{ type: Schema.Types.ObjectId, ref: "User" }],
  },
  { timestamps: true }
)

userSchema.index({ email: 1 })

const User = mongoose.model<IUser>("User", userSchema)
export default User
