import {
  PutObjectCommand,
  DeleteObjectCommand,
  GetObjectCommand,
} from "@aws-sdk/client-s3"
import { getSignedUrl } from "@aws-sdk/s3-request-presigner"
import s3Client from "../config/s3.config"
import { v4 as uuidv4 } from "uuid"

const BUCKET = process.env.AWS_BUCKET_NAME as string

export const uploadToS3 = async (
  file: Express.Multer.File,
  folder = "uploads"
): Promise<{ url: string; key: string }> => {
  const ext = file.originalname.split(".").pop()
  const key = `${folder}/${uuidv4()}.${ext}`

  await s3Client.send(
    new PutObjectCommand({
      Bucket: BUCKET,
      Key: key,
      Body: file.buffer,
      ContentType: file.mimetype,
    })
  )

  const url = `https://${BUCKET}.s3.${process.env.AWS_REGION}.amazonaws.com/${key}`
  return { url, key }
}

export const deleteFromS3 = async (key: string) => {
  await s3Client.send(
    new DeleteObjectCommand({
      Bucket: BUCKET,
      Key: key,
    })
  )
}

export const getSignedFileUrl = async (key: string, expiresIn = 3600) => {
  const command = new GetObjectCommand({ Bucket: BUCKET, Key: key })
  return getSignedUrl(s3Client, command, { expiresIn })
}
