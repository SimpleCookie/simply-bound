import { z } from 'zod'

export const sendMessageSchema = z.object({
  content: z.string().min(1).max(2000),
})

export const reportMessageSchema = z.object({
  reason: z.enum(['abuse', 'spam', 'harassment', 'other']),
  details: z.string().max(1000).nullable(),
})

export type SendMessageInput = z.infer<typeof sendMessageSchema>
export type ReportMessageInput = z.infer<typeof reportMessageSchema>
