import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface User {
  id: string
  name: string
  username: string
  email: string
  avatar?: string
  verified: boolean
  bio?: string
  following: number
  followers: number
  joinedDate: string
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<boolean>
  signup: (name: string, username: string, email: string, password: string) => Promise<boolean>
  logout: () => void
  updateProfile: (updates: Partial<User>) => void
}

// Mock users database
const mockUsers: User[] = [
  {
    id: "1",
    name: "John Doe",
    username: "johndoe",
    email: "john@example.com",
    avatar: "/abstract-profile.png",
    verified: true,
    bio: "Software developer passionate about clean code and minimalist design.",
    following: 234,
    followers: 1205,
    joinedDate: "March 2020",
  },
  {
    id: "2",
    name: "Sarah Wilson",
    username: "sarahw",
    email: "sarah@example.com",
    avatar: "/diverse-woman-portrait.png",
    verified: false,
    bio: "Designer & photographer. Love capturing beautiful moments.",
    following: 156,
    followers: 892,
    joinedDate: "July 2021",
  },
]

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email: string, password: string) => {
        set({ isLoading: true })

        // Simulate API call delay
        await new Promise((resolve) => setTimeout(resolve, 1000))

        // Mock authentication - in real app, this would be an API call
        const user = mockUsers.find((u) => u.email === email)

        if (user && password === "password") {
          set({ user, isAuthenticated: true, isLoading: false })
          return true
        }

        set({ isLoading: false })
        return false
      },

      signup: async (name: string, username: string, email: string, password: string) => {
        set({ isLoading: true })

        // Simulate API call delay
        await new Promise((resolve) => setTimeout(resolve, 1000))

        // Check if user already exists
        const existingUser = mockUsers.find((u) => u.email === email || u.username === username)

        if (existingUser) {
          set({ isLoading: false })
          return false
        }

        // Create new user
        const newUser: User = {
          id: String(mockUsers.length + 1),
          name,
          username,
          email,
          avatar: "/abstract-geometric-shapes.png",
          verified: false,
          bio: "",
          following: 0,
          followers: 0,
          joinedDate: new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" }),
        }

        mockUsers.push(newUser)
        set({ user: newUser, isAuthenticated: true, isLoading: false })
        return true
      },

      logout: () => {
        set({ user: null, isAuthenticated: false })
      },

      updateProfile: (updates: Partial<User>) => {
        const { user } = get()
        if (user) {
          const updatedUser = { ...user, ...updates }
          set({ user: updatedUser })
        }
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
)
