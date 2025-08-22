import { create } from "zustand"
import type { User } from "./auth-store"

// Extended mock users database with more users
export const mockUsers: User[] = [
  {
    id: "1",
    name: "John Doe",
    username: "johndoe",
    email: "john@example.com",
    avatar: "/abstract-profile.png",
    verified: true,
    bio: "Software developer passionate about clean code and minimalist design. Building the future one line at a time.",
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
    bio: "Designer & photographer. Love capturing beautiful moments and creating meaningful experiences.",
    following: 156,
    followers: 892,
    joinedDate: "July 2021",
  },
  {
    id: "3",
    name: "Tech News",
    username: "technews",
    email: "tech@example.com",
    avatar: "/interconnected-tech.png",
    verified: true,
    bio: "Your daily dose of technology news and insights. Covering the latest in web development, AI, and innovation.",
    following: 89,
    followers: 15420,
    joinedDate: "January 2019",
  },
  {
    id: "4",
    name: "React",
    username: "reactjs",
    email: "react@example.com",
    avatar: "/developer-working.png",
    verified: true,
    bio: "A JavaScript library for building user interfaces. Maintained by Meta and the community.",
    following: 45,
    followers: 234567,
    joinedDate: "May 2013",
  },
  {
    id: "5",
    name: "Tailwind CSS",
    username: "tailwindcss",
    email: "tailwind@example.com",
    avatar: "/diverse-designers-brainstorming.png",
    verified: true,
    bio: "A utility-first CSS framework for rapidly building custom user interfaces.",
    following: 23,
    followers: 89234,
    joinedDate: "November 2017",
  },
]

// Mock posts data for user profiles
export interface Post {
  id: string
  userId: string
  content: string
  timestamp: string
  likes: number
  retweets: number
  replies: number
  liked: boolean
  retweeted: boolean
}

export const mockPosts: Post[] = [
  {
    id: "1",
    userId: "1",
    content:
      "Just shipped a new feature for our app! The black and white design really makes the content pop. What do you think about minimalist UI design?",
    timestamp: "2h",
    likes: 24,
    retweets: 8,
    replies: 12,
    liked: false,
    retweeted: false,
  },
  {
    id: "2",
    userId: "2",
    content: "Beautiful sunset today! Sometimes the simple moments are the most meaningful. 🌅",
    timestamp: "4h",
    likes: 156,
    retweets: 23,
    replies: 45,
    liked: true,
    retweeted: false,
  },
  {
    id: "3",
    userId: "3",
    content:
      "Breaking: New framework announced that promises to revolutionize web development. Early adopters are already seeing 40% performance improvements.",
    timestamp: "6h",
    likes: 89,
    retweets: 67,
    replies: 34,
    liked: false,
    retweeted: true,
  },
  {
    id: "4",
    userId: "1",
    content:
      "Working on some exciting new projects. The intersection of design and technology never ceases to amaze me.",
    timestamp: "1d",
    likes: 45,
    retweets: 12,
    replies: 8,
    liked: false,
    retweeted: false,
  },
  {
    id: "5",
    userId: "2",
    content:
      "Just finished a photography session in the city. The contrast between old architecture and modern design is stunning.",
    timestamp: "2d",
    likes: 78,
    retweets: 15,
    replies: 23,
    liked: false,
    retweeted: false,
  },
]

interface UserState {
  getUserByUsername: (username: string) => User | undefined
  getUserPosts: (userId: string) => Post[]
  followUser: (userId: string) => void
  unfollowUser: (userId: string) => void
  isFollowing: (userId: string) => boolean
}

export const useUserStore = create<UserState>((set, get) => ({
  getUserByUsername: (username: string) => {
    return mockUsers.find((user) => user.username === username)
  },

  getUserPosts: (userId: string) => {
    return mockPosts.filter((post) => post.userId === userId)
  },

  followUser: (userId: string) => {
    // In a real app, this would make an API call
    console.log(`Following user ${userId}`)
  },

  unfollowUser: (userId: string) => {
    // In a real app, this would make an API call
    console.log(`Unfollowing user ${userId}`)
  },

  isFollowing: (userId: string) => {
    // Mock following logic - in real app, this would check actual following status
    return Math.random() > 0.5
  },
}))
