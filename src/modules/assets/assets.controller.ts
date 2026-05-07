import { Request, Response, NextFunction } from "express"
import * as assetsService from "./assets.service"

export const uploadAsset = async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.file) throw new Error("No file provided")
    const folder = (req.query.folder as string) || "uploads"
    const result = await assetsService.uploadAsset(req.file, folder)
    res.status(201).json({ status: "success", data: result })
  } catch (err) { next(err) }
}

export const deleteAsset = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await assetsService.deleteAsset(req.body.key)
    res.json({ status: "success", message: "File deleted" })
  } catch (err) { next(err) }
}

export const getAsset = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await assetsService.getAsset(req.query.key as string)
    res.json({ status: "success", data: result })
  } catch (err) { next(err) }
}
