import { z } from 'zod'

export const loginWithGoogleSchema = z.object({
  idToken: z.string().min(1),
})

export const refreshSessionSchema = z.object({
  refreshToken: z.string().min(1),
})

export type LoginWithGoogleInput = z.infer<typeof loginWithGoogleSchema>
export type RefreshSessionInput = z.infer<typeof refreshSessionSchema>
