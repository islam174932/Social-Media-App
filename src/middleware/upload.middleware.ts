import { Request, Response, NextFunction } from "express"
import { uploadToS3 } from "../providers/s3.provider"

export const handleFileUpload = (folder = "uploads") => {
  return async (req: Request, res: Response, next: NextFunction) => {
    if (!req.file) return next()
    try {
      const { url, key } = await uploadToS3(req.file, folder)
      req.fileUrl = url
      req.fileKey = key
      next()
    } catch (err) {
      next(err)
    }
  }
}
