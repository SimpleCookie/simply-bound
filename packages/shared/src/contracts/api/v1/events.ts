import { z } from 'zod'

export const createEventRequestSchema = z.object({
  eventType: z.enum(['walk', 'group_walk', 'dog_sitting']),
  city: z.string().min(2).max(64),
  notes: z.string().max(500).nullable(),
  requestedAt: z.iso.datetime(),
})

export const updateEventRequestSchema = z.object({
  eventType: z.enum(['walk', 'group_walk', 'dog_sitting']),
  city: z.string().min(2).max(64),
  notes: z.string().max(500).nullable(),
  requestedAt: z.iso.datetime(),
})

export const createEventPlanSchema = z.object({
  eventRequestId: z.uuid(),
  matchedUserId: z.uuid(),
  startsAt: z.iso.datetime(),
  meetingPoint: z.string().min(2).max(128),
})

export const updateEventPlanStatusSchema = z.object({
  status: z.enum(['accepted', 'declined', 'cancelled']),
})

export const showInterestSchema = z.object({
  message: z.string().max(400).nullable(),
})

export type CreateEventRequestInput = z.infer<typeof createEventRequestSchema>
export type UpdateEventRequestInput = z.infer<typeof updateEventRequestSchema>
export type CreateEventPlanInput = z.infer<typeof createEventPlanSchema>
export type UpdateEventPlanStatusInput = z.infer<typeof updateEventPlanStatusSchema>
export type ShowInterestInput = z.infer<typeof showInterestSchema>
