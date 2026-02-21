import { z } from 'zod'

export const updateProfileSchema = z.object({
  displayName: z.string().min(2).max(64),
  bio: z.string().max(280).nullable(),
  avatarUrl: z.url().nullable(),
  photoUrls: z.array(z.url()).max(8),
  age: z.number().int().min(18).max(100).nullable(),
  gender: z.string().max(32).nullable(),
  education: z.string().max(120).nullable(),
})

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>
