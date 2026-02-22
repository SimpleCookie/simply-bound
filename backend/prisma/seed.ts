import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const userIds = {
  demo: '11111111-1111-4111-8111-111111111111',
  lina: '22222222-2222-4222-8222-222222222222',
  marcus: '33333333-3333-4333-8333-333333333333',
  sofia: '44444444-4444-4444-8444-444444444444',
  noah: '55555555-5555-4555-8555-555555555555',
  aisha: '66666666-6666-4666-8666-666666666666',
} as const

const eventRequestIds = {
  stockholmMorning: 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaaa1',
  gothenburgEvening: 'aaaaaaa2-aaaa-4aaa-8aaa-aaaaaaaaaaa2',
  malmoLunch: 'aaaaaaa3-aaaa-4aaa-8aaa-aaaaaaaaaaa3',
} as const

const eventPlanIds = {
  acceptedPlan: 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbbb1',
  pendingPlan: 'bbbbbbb2-bbbb-4bbb-8bbb-bbbbbbbbbbb2',
} as const

const conversationIds = {
  acceptedConversation: 'ccccccc1-cccc-4ccc-8ccc-ccccccccccc1',
} as const

const now = Date.now()

const daysAgo = (days: number): Date => new Date(now - days * 24 * 60 * 60 * 1000)
const hoursFromNow = (hours: number): Date => new Date(now + hours * 60 * 60 * 1000)

const seed = async (): Promise<void> => {
  await prisma.$transaction([
    prisma.messageReport.deleteMany(),
    prisma.message.deleteMany(),
    prisma.conversation.deleteMany(),
    prisma.eventPlan.deleteMany(),
    prisma.eventRequest.deleteMany(),
    prisma.notification.deleteMany(),
    prisma.session.deleteMany(),
    prisma.verification.deleteMany(),
    prisma.userBlock.deleteMany(),
    prisma.userReport.deleteMany(),
    prisma.auditLog.deleteMany(),
    prisma.featureFlag.deleteMany(),
    prisma.user.deleteMany(),
  ])

  await prisma.user.createMany({
    data: [
      {
        id: userIds.demo,
        email: 'demo@simplybound.app',
        displayName: 'Demo User',
        avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
        photoUrls: [
          'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=400&q=80',
          'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=400&q=80',
        ],
        bio: 'New in town and looking for safe walking buddies.',
        age: 29,
        gender: 'Woman',
        education: 'Bachelor in Design',
        role: 'member',
        isVerified: true,
        googleSub: 'google-demo@simplybound.app',
        createdAt: daysAgo(21),
      },
      {
        id: userIds.lina,
        email: 'lina@example.test',
        displayName: 'Lina Sjöberg',
        avatarUrl: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=400&q=80',
        photoUrls: ['https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?auto=format&fit=crop&w=400&q=80'],
        bio: 'Night-shift nurse. Usually available after 22:00.',
        age: 34,
        gender: 'Woman',
        education: 'RN Nursing',
        role: 'member',
        isVerified: true,
        googleSub: 'google-lina@example.test',
        createdAt: daysAgo(18),
      },
      {
        id: userIds.marcus,
        email: 'marcus@example.test',
        displayName: 'Marcus Holm',
        avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
        photoUrls: ['https://images.unsplash.com/photo-1561037404-61cd46aa615b?auto=format&fit=crop&w=400&q=80'],
        bio: 'Dog owner, prefers 30-45 min routes.',
        age: 31,
        gender: 'Man',
        education: 'Vocational IT',
        role: 'member',
        isVerified: false,
        googleSub: 'google-marcus@example.test',
        createdAt: daysAgo(14),
      },
      {
        id: userIds.sofia,
        email: 'sofia@example.test',
        displayName: 'Sofia Lind',
        avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
        photoUrls: [],
        bio: 'Can do weekend daytime walks.',
        age: 27,
        gender: 'Woman',
        education: 'MSc Urban Planning',
        role: 'member',
        isVerified: true,
        googleSub: 'google-sofia@example.test',
        createdAt: daysAgo(10),
      },
      {
        id: userIds.noah,
        email: 'noah@example.test',
        displayName: 'Noah Berg',
        avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80',
        photoUrls: ['https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=400&q=80'],
        bio: 'Prefers city-center routes near transit stops.',
        age: 25,
        gender: 'Man',
        education: 'BSc Computer Science',
        role: 'member',
        isVerified: false,
        googleSub: 'google-noah@example.test',
        createdAt: daysAgo(8),
      },
      {
        id: userIds.aisha,
        email: 'aisha@example.test',
        displayName: 'Aisha Rahman',
        avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80',
        photoUrls: [],
        bio: 'Admin moderator account for demo environment.',
        age: 38,
        gender: 'Woman',
        education: 'MSc Public Policy',
        role: 'admin',
        isVerified: true,
        googleSub: 'google-aisha@example.test',
        createdAt: daysAgo(30),
      },
    ],
  })

  await prisma.verification.createMany({
    data: [
      {
        userId: userIds.demo,
        provider: 'bankid-stub',
        status: 'approved',
        startedAt: daysAgo(20),
        completedAt: daysAgo(20),
      },
      {
        userId: userIds.lina,
        provider: 'bankid-stub',
        status: 'approved',
        startedAt: daysAgo(15),
        completedAt: daysAgo(15),
      },
      {
        userId: userIds.noah,
        provider: 'bankid-stub',
        status: 'pending',
        startedAt: daysAgo(2),
        completedAt: null,
      },
    ],
  })

  await prisma.eventRequest.createMany({
    data: [
      {
        id: eventRequestIds.stockholmMorning,
        requesterUserId: userIds.demo,
        eventType: 'walk',
        city: 'Stockholm',
        notes: 'Morning route from Odenplan to Hagaparken.',
        requestedAt: daysAgo(1),
        status: 'matched',
      },
      {
        id: eventRequestIds.gothenburgEvening,
        requesterUserId: userIds.sofia,
        eventType: 'walk',
        city: 'Gothenburg',
        notes: 'Evening walk from Linnéplatsen around Slottsskogen.',
        requestedAt: daysAgo(2),
        status: 'open',
      },
      {
        id: eventRequestIds.malmoLunch,
        requesterUserId: userIds.noah,
        eventType: 'group_walk',
        city: 'Malmö',
        notes: 'Short lunch break group walk near Triangeln.',
        requestedAt: daysAgo(3),
        status: 'open',
      },
    ],
  })

  await prisma.eventPlan.createMany({
    data: [
      {
        id: eventPlanIds.acceptedPlan,
        eventRequestId: eventRequestIds.stockholmMorning,
        requesterUserId: userIds.demo,
        matchedUserId: userIds.lina,
        startsAt: hoursFromNow(18),
        meetingPoint: 'Odenplan station main entrance',
        status: 'accepted',
      },
      {
        id: eventPlanIds.pendingPlan,
        eventRequestId: eventRequestIds.gothenburgEvening,
        requesterUserId: userIds.sofia,
        matchedUserId: userIds.marcus,
        startsAt: hoursFromNow(26),
        meetingPoint: 'Linnéplatsen tram stop',
        status: 'proposed',
      },
    ],
  })

  await prisma.conversation.create({
    data: {
      id: conversationIds.acceptedConversation,
      eventPlanId: eventPlanIds.acceptedPlan,
      createdAt: daysAgo(1),
    },
  })

  await prisma.message.createMany({
    data: [
      {
        conversationId: conversationIds.acceptedConversation,
        senderUserId: userIds.demo,
        content: 'Hi Lina! Does 07:30 still work for tomorrow?',
        createdAt: hoursFromNow(-8),
      },
      {
        conversationId: conversationIds.acceptedConversation,
        senderUserId: userIds.lina,
        content: 'Yes, perfect. I will be there 5 minutes early.',
        createdAt: hoursFromNow(-7.5),
      },
      {
        conversationId: conversationIds.acceptedConversation,
        senderUserId: userIds.demo,
        content: 'Great, I will wear a blue jacket so you can spot me.',
        createdAt: hoursFromNow(-7),
      },
      {
        conversationId: conversationIds.acceptedConversation,
        senderUserId: userIds.lina,
        content: 'Thanks! I will bring reflective bands too.',
        createdAt: hoursFromNow(-6.5),
      },
    ],
  })

  const flaggedMessage = await prisma.message.create({
    data: {
      conversationId: conversationIds.acceptedConversation,
      senderUserId: userIds.demo,
      content: 'Can we change route if needed depending on weather?',
      createdAt: hoursFromNow(-5),
    },
  })

  await prisma.messageReport.create({
    data: {
      messageId: flaggedMessage.id,
      reporterUserId: userIds.lina,
      reason: 'other',
      details: 'Fixture report for moderation queue demo.',
      createdAt: hoursFromNow(-4.5),
    },
  })

  await prisma.notification.createMany({
    data: [
      {
        userId: userIds.demo,
        type: 'event.plan.accepted',
        title: 'Event plan accepted',
        body: 'Lina accepted your walk event in Stockholm.',
        createdAt: hoursFromNow(-9),
        readAt: hoursFromNow(-8.7),
      },
      {
        userId: userIds.lina,
        type: 'message.new',
        title: 'New message from Demo User',
        body: 'Conversation updated for your accepted event plan.',
        createdAt: hoursFromNow(-6),
        readAt: null,
      },
      {
        userId: userIds.sofia,
        type: 'event.request.match_suggestion',
        title: 'Potential event buddy found',
        body: 'Marcus matches your preferred evening route.',
        createdAt: hoursFromNow(-3),
        readAt: null,
      },
    ],
  })

  await prisma.userBlock.create({
    data: {
      blockerUserId: userIds.noah,
      blockedUserId: userIds.marcus,
      reason: 'Unwanted repeated contact in previous chat.',
      createdAt: daysAgo(1),
    },
  })

  await prisma.userReport.create({
    data: {
      reporterUserId: userIds.sofia,
      reportedUserId: userIds.noah,
      reason: 'profile_misuse',
      details: 'Fixture report for admin dashboard testing.',
      createdAt: daysAgo(1),
    },
  })

  await prisma.featureFlag.createMany({
    data: [
      {
        key: 'messaging.polling.v2',
        enabled: true,
        description: 'Enable faster message polling cadence for pilot group.',
      },
      {
        key: 'event.match.autoSuggest',
        enabled: false,
        description: 'Suggest best match candidates automatically.',
      },
    ],
  })

  await prisma.auditLog.createMany({
    data: [
      {
        actorUserId: userIds.demo,
        action: 'auth.login_google',
        entityType: 'user',
        entityId: userIds.demo,
        metadata: { source: 'fixture-seed', ip: '127.0.0.1' },
        createdAt: hoursFromNow(-10),
      },
      {
        actorUserId: userIds.aisha,
        action: 'admin.feature_flag.update',
        entityType: 'feature_flag',
        entityId: 'event.match.autoSuggest',
        metadata: { source: 'fixture-seed', enabled: false },
        createdAt: hoursFromNow(-2),
      },
    ],
  })

  console.log('Fixture seed complete.')
}

seed()
  .catch((error) => {
    console.error('Fixture seed failed:', error)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
