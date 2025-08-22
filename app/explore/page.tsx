"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { AuthGuard } from "@/components/auth/auth-guard"
import { useAuthStore } from "@/lib/auth-store"
import {
  ArrowLeft,
  Search,
  TrendingUp,
  Hash,
  Users,
  Sparkles,
  Heart,
  MessageCircle,
  Repeat2,
  Share,
  MoreHorizontal,
  Flame,
  Globe,
  Code,
  Palette,
  Music,
} from "lucide-react"

// Mock data for trending topics
const trendingTopics = [
  {
    id: 1,
    hashtag: "#WebDevelopment",
    posts: "42.1K",
    category: "Technology",
    growth: "+15%",
  },
  {
    id: 2,
    hashtag: "#BlackAndWhiteDesign",
    posts: "18.3K",
    category: "Design",
    growth: "+8%",
  },
  {
    id: 3,
    hashtag: "#NextJS15",
    posts: "25.7K",
    category: "Technology",
    growth: "+22%",
  },
  {
    id: 4,
    hashtag: "#MinimalistUI",
    posts: "12.8K",
    category: "Design",
    growth: "+12%",
  },
  {
    id: 5,
    hashtag: "#ReactTips",
    posts: "31.2K",
    category: "Technology",
    growth: "+18%",
  },
  {
    id: 6,
    hashtag: "#UIInspiration",
    posts: "9.4K",
    category: "Design",
    growth: "+6%",
  },
]

// Mock data for suggested users
const suggestedUsers = [
  {
    id: 1,
    name: "Alex Chen",
    username: "alexchen",
    avatar: "/abstract-profile.png",
    verified: false,
    bio: "Frontend Developer passionate about clean code and beautiful UIs",
    followers: "2.1K",
    category: "Developer",
  },
  {
    id: 2,
    name: "Design Weekly",
    username: "designweekly",
    avatar: "/diverse-woman-portrait.png",
    verified: true,
    bio: "Weekly design inspiration and trends. Curating the best in digital design.",
    followers: "45.2K",
    category: "Design",
  },
  {
    id: 3,
    name: "Code Academy",
    username: "codeacademy",
    avatar: "/developer-working.png",
    verified: true,
    bio: "Learn to code with interactive lessons and real-world projects",
    followers: "128K",
    category: "Education",
  },
  {
    id: 4,
    name: "Maria Rodriguez",
    username: "mariadesigns",
    avatar: "/diverse-designers-brainstorming.png",
    verified: false,
    bio: "UX Designer crafting delightful digital experiences",
    followers: "8.7K",
    category: "Designer",
  },
]

// Mock data for trending posts
const trendingPosts = [
  {
    id: 1,
    user: {
      name: "Design Systems Co",
      username: "designsystems",
      avatar: "/interconnected-tech.png",
      verified: true,
    },
    content:
      "The future of design systems is here! Our new component library reduces development time by 60% while maintaining perfect consistency across all platforms. 🎨✨",
    timestamp: "3h",
    likes: 342,
    retweets: 89,
    replies: 67,
    category: "Design",
  },
  {
    id: 2,
    user: {
      name: "JavaScript Weekly",
      username: "jsweekly",
      avatar: "/abstract-geometric-shapes.png",
      verified: true,
    },
    content:
      "Breaking: New JavaScript framework achieves 40% faster rendering than React. Early benchmarks show incredible performance improvements. The web development landscape is evolving rapidly!",
    timestamp: "5h",
    likes: 1247,
    retweets: 456,
    replies: 234,
    category: "Technology",
  },
  {
    id: 3,
    user: {
      name: "Creative Studio",
      username: "creativestudio",
      avatar: "/diverse-woman-portrait.png",
      verified: false,
    },
    content:
      "Sometimes the most powerful designs are the simplest ones. This black and white portfolio we just launched proves that minimalism can be incredibly impactful.",
    timestamp: "8h",
    likes: 892,
    retweets: 234,
    replies: 156,
    category: "Design",
  },
]

const categories = [
  { id: "all", label: "For you", icon: Sparkles },
  { id: "trending", label: "Trending", icon: TrendingUp },
  { id: "technology", label: "Technology", icon: Code },
  { id: "design", label: "Design", icon: Palette },
  { id: "music", label: "Music", icon: Music },
  { id: "global", label: "Global", icon: Globe },
]

export default function ExplorePage() {
  const { user } = useAuthStore()
  const [searchQuery, setSearchQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState("all")
  const [activeTab, setActiveTab] = useState<"posts" | "people" | "topics">("posts")

  const filteredTrendingTopics = trendingTopics.filter(
    (topic) =>
      activeCategory === "all" ||
      topic.category.toLowerCase() === activeCategory ||
      topic.hashtag.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const filteredSuggestedUsers = suggestedUsers.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.bio.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const filteredTrendingPosts = trendingPosts.filter(
    (post) =>
      activeCategory === "all" ||
      post.category.toLowerCase() === activeCategory ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.user.name.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <AuthGuard>
      <div className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto border-x border-border/50">
          {/* Header */}
          <div className="sticky top-0 bg-background/95 backdrop-blur-xl border-b border-border/50 p-6 z-10">
            <div className="flex items-center gap-4 mb-6">
              <Link href="/">
                <Button variant="ghost" size="sm" className="rounded-full p-2">
                  <ArrowLeft className="h-5 w-5" />
                </Button>
              </Link>
              <h1 className="text-2xl font-bold">Explore</h1>
            </div>

            {/* Search Bar */}
            <div className="relative mb-6">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search for topics, people, or posts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-4 py-3 rounded-2xl bg-muted/50 border-0 text-lg focus-visible:ring-2 focus-visible:ring-accent"
              />
            </div>

            {/* Category Tabs */}
            <div className="flex gap-2 overflow-x-auto pb-2">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={activeCategory === category.id ? "default" : "ghost"}
                  className={`flex-shrink-0 rounded-2xl px-4 py-2 transition-all duration-200 ${
                    activeCategory === category.id ? "bg-accent text-accent-foreground shadow-lg" : "hover:bg-muted/80"
                  }`}
                  onClick={() => setActiveCategory(category.id)}
                >
                  <category.icon className="h-4 w-4 mr-2" />
                  {category.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Content Tabs */}
          <div className="border-b border-border/50">
            <div className="flex">
              <Button
                variant="ghost"
                className={`flex-1 rounded-none py-4 ${
                  activeTab === "posts" ? "border-b-2 border-accent text-accent" : ""
                }`}
                onClick={() => setActiveTab("posts")}
              >
                Posts
              </Button>
              <Button
                variant="ghost"
                className={`flex-1 rounded-none py-4 ${
                  activeTab === "people" ? "border-b-2 border-accent text-accent" : ""
                }`}
                onClick={() => setActiveTab("people")}
              >
                People
              </Button>
              <Button
                variant="ghost"
                className={`flex-1 rounded-none py-4 ${
                  activeTab === "topics" ? "border-b-2 border-accent text-accent" : ""
                }`}
                onClick={() => setActiveTab("topics")}
              >
                Topics
              </Button>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            {activeTab === "posts" && (
              <div className="space-y-6">
                <div className="flex items-center gap-2 mb-4">
                  <Flame className="h-5 w-5 text-accent" />
                  <h2 className="text-xl font-bold">Trending Posts</h2>
                </div>
                {filteredTrendingPosts.map((post, index) => (
                  <Card
                    key={post.id}
                    className="border-border/50 hover:bg-muted/30 transition-all duration-200 animate-fade-in hover:shadow-md"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <CardContent className="p-6">
                      <div className="flex gap-4">
                        <Link href={`/profile/${post.user.username}`}>
                          <Avatar className="h-12 w-12 hover:opacity-80 transition-all duration-200 hover:scale-105 ring-2 ring-transparent hover:ring-accent/20">
                            <AvatarImage src={post.user.avatar || "/placeholder.svg"} />
                            <AvatarFallback className="bg-accent/10 text-accent font-semibold">
                              {post.user.name[0]}
                            </AvatarFallback>
                          </Avatar>
                        </Link>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-3">
                            <Link
                              href={`/profile/${post.user.username}`}
                              className="font-bold text-lg hover:underline transition-colors hover:text-accent"
                            >
                              {post.user.name}
                            </Link>
                            {post.user.verified && (
                              <Badge
                                variant="secondary"
                                className="bg-accent text-accent-foreground px-2 py-1 rounded-full"
                              >
                                ✓
                              </Badge>
                            )}
                            <Link
                              href={`/profile/${post.user.username}`}
                              className="text-muted-foreground hover:underline hover:text-accent transition-colors"
                            >
                              @{post.user.username}
                            </Link>
                            <span className="text-muted-foreground">·</span>
                            <span className="text-muted-foreground">{post.timestamp}</span>
                            <Button variant="ghost" size="sm" className="ml-auto hover:bg-muted/60 rounded-full">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </div>
                          <p className="mb-6 leading-relaxed text-lg">{post.content}</p>
                          <div className="flex items-center justify-between max-w-lg">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-muted-foreground hover:text-accent hover:bg-accent/10 rounded-full px-4 py-2 transition-all duration-200"
                            >
                              <MessageCircle className="h-5 w-5 mr-2" />
                              {post.replies}
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-muted-foreground hover:text-accent hover:bg-accent/10 rounded-full px-4 py-2 transition-all duration-200"
                            >
                              <Repeat2 className="h-5 w-5 mr-2" />
                              {post.retweets}
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-muted-foreground hover:text-red-500 hover:bg-red-50 rounded-full px-4 py-2 transition-all duration-200"
                            >
                              <Heart className="h-5 w-5 mr-2" />
                              {post.likes}
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-muted-foreground hover:text-accent hover:bg-accent/10 rounded-full px-4 py-2 transition-all duration-200"
                            >
                              <Share className="h-5 w-5" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {activeTab === "people" && (
              <div className="space-y-6">
                <div className="flex items-center gap-2 mb-4">
                  <Users className="h-5 w-5 text-accent" />
                  <h2 className="text-xl font-bold">Suggested for you</h2>
                </div>
                <div className="grid gap-4">
                  {filteredSuggestedUsers.map((suggestedUser, index) => (
                    <Card
                      key={suggestedUser.id}
                      className="border-border/50 hover:bg-muted/30 transition-all duration-200 animate-fade-in hover:shadow-md"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex gap-4 flex-1">
                            <Link href={`/profile/${suggestedUser.username}`}>
                              <Avatar className="h-16 w-16 hover:opacity-80 transition-all duration-200 hover:scale-105 ring-2 ring-accent/20">
                                <AvatarImage src={suggestedUser.avatar || "/placeholder.svg"} />
                                <AvatarFallback className="bg-accent/10 text-accent font-semibold text-lg">
                                  {suggestedUser.name[0]}
                                </AvatarFallback>
                              </Avatar>
                            </Link>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <Link
                                  href={`/profile/${suggestedUser.username}`}
                                  className="font-bold text-xl hover:underline transition-colors hover:text-accent"
                                >
                                  {suggestedUser.name}
                                </Link>
                                {suggestedUser.verified && (
                                  <Badge
                                    variant="secondary"
                                    className="bg-accent text-accent-foreground px-2 py-1 rounded-full"
                                  >
                                    ✓
                                  </Badge>
                                )}
                              </div>
                              <Link
                                href={`/profile/${suggestedUser.username}`}
                                className="text-muted-foreground hover:underline hover:text-accent transition-colors mb-3 block"
                              >
                                @{suggestedUser.username}
                              </Link>
                              <p className="text-muted-foreground mb-3 leading-relaxed">{suggestedUser.bio}</p>
                              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                <span>{suggestedUser.followers} followers</span>
                                <Badge variant="outline" className="text-xs">
                                  {suggestedUser.category}
                                </Badge>
                              </div>
                            </div>
                          </div>
                          <Button
                            variant="outline"
                            className="rounded-2xl bg-transparent border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-all duration-200 ml-4"
                          >
                            Follow
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "topics" && (
              <div className="space-y-6">
                <div className="flex items-center gap-2 mb-4">
                  <Hash className="h-5 w-5 text-accent" />
                  <h2 className="text-xl font-bold">Trending Topics</h2>
                </div>
                <div className="grid gap-4">
                  {filteredTrendingTopics.map((topic, index) => (
                    <Card
                      key={topic.id}
                      className="border-border/50 hover:bg-muted/30 transition-all duration-200 cursor-pointer animate-fade-in hover:shadow-md"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <Hash className="h-5 w-5 text-accent" />
                              <h3 className="font-bold text-xl text-accent hover:underline transition-colors">
                                {topic.hashtag}
                              </h3>
                              <Badge
                                variant="secondary"
                                className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                              >
                                {topic.growth}
                              </Badge>
                            </div>
                            <p className="text-muted-foreground mb-1">{topic.posts} posts</p>
                            <Badge variant="outline" className="text-xs">
                              {topic.category}
                            </Badge>
                          </div>
                          <div className="text-right">
                            <TrendingUp className="h-8 w-8 text-accent mb-2" />
                            <p className="text-sm text-muted-foreground">Trending</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </AuthGuard>
  )
}
