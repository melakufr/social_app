import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface Notification {
  id: string
  type: "like" | "retweet" | "follow" | "mention" | "reply"
  fromUser: {
    name: string
    username: string
    avatar: string
    verified?: boolean
  }
  content?: string
  postContent?: string
  timestamp: string
  read: boolean
  createdAt: Date
}

interface NotificationsState {
  notifications: Notification[]
  unreadCount: number
  addNotification: (notification: Omit<Notification, "id" | "createdAt">) => void
  markAsRead: (id: string) => void
  markAllAsRead: () => void
  getUnreadCount: () => number
}

// Mock notifications data
const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "like",
    fromUser: {
      name: "Sarah Wilson",
      username: "sarahw",
      avatar: "/diverse-woman-portrait.png",
      verified: false,
    },
    postContent: "Just shipped a new feature for our app! The black and white design really makes the content pop.",
    timestamp: "2m",
    read: false,
    createdAt: new Date(Date.now() - 2 * 60 * 1000),
  },
  {
    id: "2",
    type: "follow",
    fromUser: {
      name: "Tech News",
      username: "technews",
      avatar: "/interconnected-tech.png",
      verified: true,
    },
    timestamp: "1h",
    read: false,
    createdAt: new Date(Date.now() - 60 * 60 * 1000),
  },
  {
    id: "3",
    type: "retweet",
    fromUser: {
      name: "React",
      username: "reactjs",
      avatar: "/developer-working.png",
      verified: true,
    },
    postContent: "Beautiful sunset today! Sometimes the simple moments are the most meaningful.",
    timestamp: "3h",
    read: true,
    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
  },
  {
    id: "4",
    type: "mention",
    fromUser: {
      name: "John Doe",
      username: "johndoe",
      avatar: "/abstract-profile.png",
      verified: true,
    },
    content: "Hey @you, what do you think about the new design trends?",
    timestamp: "5h",
    read: true,
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
  },
  {
    id: "5",
    type: "reply",
    fromUser: {
      name: "Tailwind CSS",
      username: "tailwindcss",
      avatar: "/diverse-designers-brainstorming.png",
      verified: true,
    },
    content: "Great point about minimalist design! We totally agree.",
    postContent: "Just shipped a new feature for our app! The black and white design really makes the content pop.",
    timestamp: "1d",
    read: true,
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
  },
]

export const useNotificationsStore = create<NotificationsState>()(
  persist(
    (set, get) => ({
      notifications: mockNotifications,
      unreadCount: mockNotifications.filter((n) => !n.read).length,

      addNotification: (notification) => {
        const newNotification: Notification = {
          ...notification,
          id: Date.now().toString(),
          createdAt: new Date(),
        }

        set((state) => ({
          notifications: [newNotification, ...state.notifications],
          unreadCount: state.unreadCount + 1,
        }))
      },

      markAsRead: (id) => {
        set((state) => ({
          notifications: state.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
          unreadCount: Math.max(
            0,
            state.unreadCount - (state.notifications.find((n) => n.id === id && !n.read) ? 1 : 0),
          ),
        }))
      },

      markAllAsRead: () => {
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, read: true })),
          unreadCount: 0,
        }))
      },

      getUnreadCount: () => get().unreadCount,
    }),
    {
      name: "notifications-storage",
    },
  ),
)
