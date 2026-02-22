import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import dayjs from 'dayjs'
import { useEffect, useReducer, useState } from 'react'
import { apiClient } from '@/app/api/client'
import { defaultEventDetailEditState, eventDetailEditReducer } from './event-detail-edit-reducer'

export const useEventDetailController = (eventId: string) => {
  const queryClient = useQueryClient()
  const [interestMessage, setInterestMessage] = useState('')
  const [editState, editDispatch] = useReducer(eventDetailEditReducer, defaultEventDetailEditState)

  const detailQuery = useQuery({
    queryKey: ['events', 'request', eventId],
    queryFn: () => apiClient.events.getRequestDetail(eventId),
  })

  const interestedUsersQuery = useQuery({
    enabled: Boolean(detailQuery.data?.isOwner),
    queryKey: ['events', 'request', eventId, 'interests'],
    queryFn: () => apiClient.events.listInterestedUsers(eventId),
  })

  useEffect(() => {
    if (!detailQuery.data) {
      return
    }
    editDispatch({
      type: 'hydrateFromEvent',
      value: {
        eventType: detailQuery.data.eventType,
        city: detailQuery.data.city,
        notes: detailQuery.data.notes ?? '',
        requestedAt: dayjs(detailQuery.data.requestedAt).format('YYYY-MM-DDTHH:mm'),
      },
    })
  }, [detailQuery.data])

  const showInterestMutation = useMutation({
    mutationFn: () => apiClient.events.showInterest(eventId, { message: interestMessage.trim() || null }),
    onSuccess: async () => {
      setInterestMessage('')
      await queryClient.invalidateQueries({ queryKey: ['events', 'request', eventId] })
    },
  })

  const updateEventMutation = useMutation({
    mutationFn: () => apiClient.events.updateRequest(eventId, {
      eventType: editState.editEventType,
      city: editState.editCity,
      notes: editState.editNotes.trim() || null,
      requestedAt: new Date(editState.editRequestedAt).toISOString(),
    }),
    onSuccess: async () => {
      editDispatch({ type: 'stopEditing' })
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['events', 'requests'] }),
        queryClient.invalidateQueries({ queryKey: ['events', 'request', eventId] }),
      ])
    },
  })

  const deleteEventMutation = useMutation({
    mutationFn: () => apiClient.events.deleteRequest(eventId),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['events', 'requests'] }),
        queryClient.invalidateQueries({ queryKey: ['events', 'request', eventId] }),
      ])
    },
  })

  return {
    detailQuery,
    interestedUsersQuery,
    interestMessage,
    setInterestMessage,
    editState,
    editDispatch,
    showInterestMutation,
    updateEventMutation,
    deleteEventMutation,
  }
}
