import { z } from "zod"

export const createCommentDto = z.object({
  content: z.string().min(1).max(1000),
  postId: z.string(),
  parentId: z.string().optional(),
})

export const addCommentReactionDto = z.object({
  type: z.enum(["like", "love", "haha", "sad", "angry"]),
})

export type CreateCommentDto = z.infer<typeof createCommentDto>
export type AddCommentReactionDto = z.infer<typeof addCommentReactionDto>
