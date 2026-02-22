import type {
  CreateEventPlanInput,
  CreateEventRequestInput,
  CursorPage,
  EventInterest,
  EventInterestedUser,
  EventRequestDetail,
  LoginWithGoogleInput,
  Message,
  Notification,
  PublicUserProfile,
  ReportMessageInput,
  SendMessageInput,
  ShowInterestInput,
  UpdateEventRequestInput,
  UpdateProfileInput,
  User,
  EventPlan,
  EventRequest,
} from '@simply-bound/shared'
import { createHttpClient, type ApiClientConfig } from './http'

export const createApiClient = (config: ApiClientConfig) => {
  const http = createHttpClient(config)

  return {
    auth: {
      loginWithGoogle: (input: LoginWithGoogleInput) =>
        http.post<{ accessToken: string; user: User }>('/api/v1/auth/google/login', input),
      refresh: () => http.post<{ accessToken: string }>('/api/v1/auth/refresh'),
      logout: () => http.post<undefined>('/api/v1/auth/logout'),
      me: () => http.get<User>('/api/v1/auth/me'),
    },
    users: {
      me: () => http.get<User>('/api/v1/users/me'),
      updateMe: (input: UpdateProfileInput) => http.patch<User>('/api/v1/users/me', input),
      list: (cursor?: string, limit = 20) =>
        http.get<CursorPage<PublicUserProfile>>(
          `/api/v1/users?limit=${String(limit)}${cursor ? `&cursor=${encodeURIComponent(cursor)}` : ''}`,
        ),
    },
    events: {
      createRequest: (input: CreateEventRequestInput) => http.post<EventRequest>('/api/v1/events/requests', input),
      listRequests: (cursor?: string, limit = 20) =>
        http.get<CursorPage<EventRequest>>(
          `/api/v1/events/requests?limit=${String(limit)}${cursor ? `&cursor=${encodeURIComponent(cursor)}` : ''}`,
        ),
      getRequestDetail: (eventId: string) => http.get<EventRequestDetail>(`/api/v1/events/requests/${eventId}`),
      updateRequest: (eventId: string, input: UpdateEventRequestInput) =>
        http.patch<EventRequest>(`/api/v1/events/requests/${eventId}`, input),
      deleteRequest: (eventId: string) =>
        http.delete<undefined>(`/api/v1/events/requests/${eventId}`),
      showInterest: (eventId: string, input: ShowInterestInput) =>
        http.post<EventInterest>(`/api/v1/events/requests/${eventId}/interests`, input),
      listInterestedUsers: (eventId: string) =>
        http.get<{ items: EventInterestedUser[] }>(`/api/v1/events/requests/${eventId}/interests`),
      createPlan: (input: CreateEventPlanInput) => http.post<EventPlan>('/api/v1/events/plans', input),
      updatePlanStatus: (planId: string, status: 'accepted' | 'declined' | 'cancelled') =>
        http.patch<EventPlan>(`/api/v1/events/plans/${planId}/status`, { status }),
    },
    messaging: {
      getConversationByEventPlan: (eventPlanId: string) =>
        http.get<{ id: string; eventPlanId: string; createdAt: string }>(
          `/api/v1/messaging/conversations/${eventPlanId}`,
        ),
      listMessages: (conversationId: string, cursor?: string, limit = 20) =>
        http.get<CursorPage<Message>>(
          `/api/v1/messaging/conversations/${conversationId}/messages?limit=${String(limit)}${cursor ? `&cursor=${encodeURIComponent(cursor)}` : ''}`,
        ),
      sendMessage: (conversationId: string, input: SendMessageInput) =>
        http.post<Message>(`/api/v1/messaging/conversations/${conversationId}/messages`, input),
      reportMessage: (messageId: string, input: ReportMessageInput) =>
        http.post(`/api/v1/messaging/messages/${messageId}/reports`, input),
    },
    notifications: {
      list: (cursor?: string, limit = 20) =>
        http.get<CursorPage<Notification>>(
          `/api/v1/notifications?limit=${String(limit)}${cursor ? `&cursor=${encodeURIComponent(cursor)}` : ''}`,
        ),
      markRead: (id: string) => http.patch<undefined>(`/api/v1/notifications/${id}/read`),
    },
    safety: {
      blockUser: (blockedUserId: string, reason: string | null) =>
        http.post('/api/v1/safety/blocks', { blockedUserId, reason }),
      reportUser: (reportedUserId: string, reason: string, details: string | null) =>
        http.post('/api/v1/safety/reports', { reportedUserId, reason, details }),
    },
  }
}
