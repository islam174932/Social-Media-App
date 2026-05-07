import mongoose from "mongoose"

const connectDB = async () => {
  const uri = process.env.MONGO_URI as string
  await mongoose
    .connect(uri)
    .then(() => console.log("MongoDB connected"))
    .catch((err) => console.log("MongoDB error:", err.message))
}

export default connectDB
