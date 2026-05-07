import { uploadToS3, deleteFromS3, getSignedFileUrl } from "../../providers/s3.provider"
import AppError from "../../common/errors/AppError"

export const uploadAsset = async (file: Express.Multer.File, folder: string) => {
  if (!file) throw new AppError("No file provided", 400)
  return uploadToS3(file, folder)
}

export const deleteAsset = async (key: string) => {
  if (!key) throw new AppError("File key is required", 400)
  await deleteFromS3(key)
  return true
}

export const getAsset = async (key: string) => {
  if (!key) throw new AppError("File key is required", 400)
  const url = await getSignedFileUrl(key)
  return { url }
}
