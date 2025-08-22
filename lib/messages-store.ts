import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface Message {
  id: string
  senderId: string
  receiverId: string
  content: string
  timestamp: string
  createdAt: Date
  read: boolean
}

export interface Conversation {
  id: string
  participants: {
    id: string
    name: string
    username: string
    avatar: string
    verified?: boolean
  }[]
  lastMessage?: Message
  unreadCount: number
  updatedAt: Date
}

interface MessagesState {
  conversations: Conversation[]
  messages: { [conversationId: string]: Message[] }
  activeConversation: string | null
  totalUnreadCount: number
  setActiveConversation: (conversationId: string | null) => void
  sendMessage: (conversationId: string, content: string, senderId: string, receiverId: string) => void
  markConversationAsRead: (conversationId: string) => void
  getConversationMessages: (conversationId: string) => Message[]
  getTotalUnreadCount: () => number
}

// Mock conversations and messages
const mockUsers = [
  {
    id: "1",
    name: "Sarah Wilson",
    username: "sarahw",
    avatar: "/diverse-woman-portrait.png",
    verified: false,
  },
  {
    id: "2",
    name: "Tech News",
    username: "technews",
    avatar: "/interconnected-tech.png",
    verified: true,
  },
  {
    id: "3",
    name: "React",
    username: "reactjs",
    avatar: "/developer-working.png",
    verified: true,
  },
  {
    id: "4",
    name: "John Doe",
    username: "johndoe",
    avatar: "/abstract-profile.png",
    verified: true,
  },
]

const mockConversations: Conversation[] = [
  {
    id: "conv-1",
    participants: [
      { id: "current-user", name: "You", username: "you", avatar: "/abstract-geometric-shapes.png" },
      mockUsers[0],
    ],
    unreadCount: 2,
    updatedAt: new Date(Date.now() - 5 * 60 * 1000),
  },
  {
    id: "conv-2",
    participants: [
      { id: "current-user", name: "You", username: "you", avatar: "/abstract-geometric-shapes.png" },
      mockUsers[1],
    ],
    unreadCount: 0,
    updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
  {
    id: "conv-3",
    participants: [
      { id: "current-user", name: "You", username: "you", avatar: "/abstract-geometric-shapes.png" },
      mockUsers[2],
    ],
    unreadCount: 1,
    updatedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
  },
  {
    id: "conv-4",
    participants: [
      { id: "current-user", name: "You", username: "you", avatar: "/abstract-geometric-shapes.png" },
      mockUsers[3],
    ],
    unreadCount: 0,
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
  },
]

const mockMessages: { [key: string]: Message[] } = {
  "conv-1": [
    {
      id: "msg-1",
      senderId: "1",
      receiverId: "current-user",
      content: "Hey! I saw your post about minimalist design. Really loved the approach!",
      timestamp: "2h",
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      read: false,
    },
    {
      id: "msg-2",
      senderId: "current-user",
      receiverId: "1",
      content: "Thank you! I've been experimenting with black and white designs lately.",
      timestamp: "1h",
      createdAt: new Date(Date.now() - 60 * 60 * 1000),
      read: true,
    },
    {
      id: "msg-3",
      senderId: "1",
      receiverId: "current-user",
      content: "Would love to collaborate on a project sometime. Are you available for freelance work?",
      timestamp: "5m",
      createdAt: new Date(Date.now() - 5 * 60 * 1000),
      read: false,
    },
  ],
  "conv-2": [
    {
      id: "msg-4",
      senderId: "2",
      receiverId: "current-user",
      content: "Thanks for sharing our article! The engagement was amazing.",
      timestamp: "2h",
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      read: true,
    },
    {
      id: "msg-5",
      senderId: "current-user",
      receiverId: "2",
      content: "Always happy to share quality content. Keep up the great work!",
      timestamp: "2h",
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      read: true,
    },
  ],
  "conv-3": [
    {
      id: "msg-6",
      senderId: "3",
      receiverId: "current-user",
      content:
        "We noticed you're building some cool React projects. Would you be interested in contributing to our docs?",
      timestamp: "1d",
      createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
      read: false,
    },
  ],
  "conv-4": [
    {
      id: "msg-7",
      senderId: "current-user",
      receiverId: "4",
      content: "Great meeting you at the conference!",
      timestamp: "3d",
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      read: true,
    },
    {
      id: "msg-8",
      senderId: "4",
      receiverId: "current-user",
      content: "Likewise! Let's definitely stay in touch.",
      timestamp: "3d",
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      read: true,
    },
  ],
}

// Update conversations with last messages
mockConversations.forEach((conv) => {
  const messages = mockMessages[conv.id] || []
  if (messages.length > 0) {
    conv.lastMessage = messages[messages.length - 1]
  }
})

export const useMessagesStore = create<MessagesState>()(
  persist(
    (set, get) => ({
      conversations: mockConversations,
      messages: mockMessages,
      activeConversation: null,
      totalUnreadCount: mockConversations.reduce((total, conv) => total + conv.unreadCount, 0),

      setActiveConversation: (conversationId) => {
        set({ activeConversation: conversationId })
        if (conversationId) {
          get().markConversationAsRead(conversationId)
        }
      },

      sendMessage: (conversationId, content, senderId, receiverId) => {
        const newMessage: Message = {
          id: `msg-${Date.now()}`,
          senderId,
          receiverId,
          content,
          timestamp: "now",
          createdAt: new Date(),
          read: true,
        }

        set((state) => {
          const updatedMessages = {
            ...state.messages,
            [conversationId]: [...(state.messages[conversationId] || []), newMessage],
          }

          const updatedConversations = state.conversations.map((conv) =>
            conv.id === conversationId ? { ...conv, lastMessage: newMessage, updatedAt: new Date() } : conv,
          )

          return {
            messages: updatedMessages,
            conversations: updatedConversations,
          }
        })
      },

      markConversationAsRead: (conversationId) => {
        set((state) => {
          const conversation = state.conversations.find((c) => c.id === conversationId)
          if (!conversation || conversation.unreadCount === 0) return state

          const updatedConversations = state.conversations.map((conv) =>
            conv.id === conversationId ? { ...conv, unreadCount: 0 } : conv,
          )

          const updatedMessages = {
            ...state.messages,
            [conversationId]: (state.messages[conversationId] || []).map((msg) => ({ ...msg, read: true })),
          }

          return {
            conversations: updatedConversations,
            messages: updatedMessages,
            totalUnreadCount: state.totalUnreadCount - conversation.unreadCount,
          }
        })
      },

      getConversationMessages: (conversationId) => {
        return get().messages[conversationId] || []
      },

      getTotalUnreadCount: () => get().totalUnreadCount,
    }),
    {
      name: "messages-storage",
    },
  ),
)
