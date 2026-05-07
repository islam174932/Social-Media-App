import { Request, Response, NextFunction } from "express"
import { ZodSchema } from "zod"

const validate = (schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body)
    if (!result.success) {
      const errors = result.error.errors.map((e) => e.message)
      return res.status(400).json({ status: "error", message: errors })
    }
    req.body = result.data
    next()
  }
}

export default validate
