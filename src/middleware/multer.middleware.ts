import multer from "multer"
import AppError from "../common/errors/AppError"

const storage = multer.memoryStorage()

const fileFilter = (
  req: Express.Request,
  file: Express.Multer.File,
  cb: multer.FileFilterCallback
) => {
  const allowed = ["image/jpeg", "image/png", "image/webp", "image/gif", "video/mp4"]
  if (allowed.includes(file.mimetype)) {
    cb(null, true)
  } else {
    cb(new AppError("File type not allowed", 400))
  }
}

export const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 },
})
