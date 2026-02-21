import { z } from 'zod'

export const createWalkRequestSchema = z.object({
  city: z.string().min(2).max(64),
  notes: z.string().max(500).nullable(),
  requestedAt: z.iso.datetime(),
})

export const createWalkPlanSchema = z.object({
  walkRequestId: z.uuid(),
  matchedUserId: z.uuid(),
  startsAt: z.iso.datetime(),
  meetingPoint: z.string().min(2).max(128),
})

export const updateWalkPlanStatusSchema = z.object({
  status: z.enum(['accepted', 'declined', 'cancelled']),
})

export type CreateWalkRequestInput = z.infer<typeof createWalkRequestSchema>
export type CreateWalkPlanInput = z.infer<typeof createWalkPlanSchema>
export type UpdateWalkPlanStatusInput = z.infer<typeof updateWalkPlanStatusSchema>
