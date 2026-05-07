import { z } from "zod"

export const createPostDto = z.object({
  content: z.string().min(1).max(2000),
  privacy: z.enum(["public", "friends", "private"]).optional().default("public"),
})

export const addReactionDto = z.object({
  type: z.enum(["like", "love", "haha", "sad", "angry"]),
})

export type CreatePostDto = z.infer<typeof createPostDto>
export type AddReactionDto = z.infer<typeof addReactionDto>
