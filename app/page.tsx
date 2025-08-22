"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { AuthGuard } from "@/components/auth/auth-guard"
import { useAuthStore } from "@/lib/auth-store"
import { useNotificationsStore } from "@/lib/notifications-store"
import { useMessagesStore } from "@/lib/messages-store"
import { useIsMobile } from "@/hooks/use-mobile"
import {
  Heart,
  MessageCircle,
  Repeat2,
  Share,
  MoreHorizontal,
  Home,
  Search,
  Bell,
  Mail,
  Bookmark,
  User,
  Settings,
  LogOut,
  Sparkles,
  TrendingUp,
  Menu,
  X,
} from "lucide-react"

const dummyPosts = [
  {
    id: 1,
    user: {
      name: "John Doe",
      username: "johndoe",
      avatar: "/abstract-profile.png",
      verified: true,
    },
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
    id: 2,
    user: {
      name: "Sarah Wilson",
      username: "sarahw",
      avatar: "/diverse-woman-portrait.png",
      verified: false,
    },
    content: "Beautiful sunset today! Sometimes the simple moments are the most meaningful. 🌅",
    timestamp: "4h",
    likes: 156,
    retweets: 23,
    replies: 45,
    liked: true,
    retweeted: false,
  },
  {
    id: 3,
    user: {
      name: "Tech News",
      username: "technews",
      avatar: "/interconnected-tech.png",
      verified: true,
    },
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
    id: 4,
    user: {
      name: "Design Studio",
      username: "designstudio",
      avatar: "/abstract-geometric-shapes.png",
      verified: true,
    },
    content:
      "The power of negative space in design cannot be overstated. Sometimes what you don't include is more important than what you do.",
    timestamp: "8h",
    likes: 67,
    retweets: 12,
    replies: 23,
    liked: false,
    retweeted: false,
  },
  {
    id: 5,
    user: {
      name: "Code Mentor",
      username: "codementor",
      avatar: "/developer-working.png",
      verified: false,
    },
    content:
      "Pro tip: Always write code as if the person who ends up maintaining it is a violent psychopath who knows where you live. 😄",
    timestamp: "10h",
    likes: 234,
    retweets: 89,
    replies: 56,
    liked: true,
    retweeted: false,
  },
  {
    id: 6,
    user: {
      name: "UI/UX Team",
      username: "uiuxteam",
      avatar: "/diverse-designers-brainstorming.png",
      verified: true,
    },
    content:
      "User research shows that 94% of first impressions are design-related. Your interface is your first handshake with users.",
    timestamp: "12h",
    likes: 145,
    retweets: 78,
    replies: 34,
    liked: false,
    retweeted: true,
  },
]

export default function HomePage() {
  const [posts, setPosts] = useState(dummyPosts)
  const [newPost, setNewPost] = useState("")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [hasMore, setHasMore] = useState(true)
  const { user, logout } = useAuthStore()
  const { unreadCount } = useNotificationsStore()
  const { totalUnreadCount } = useMessagesStore()
  const isMobile = useIsMobile()
  const observerRef = useRef<HTMLDivElement>(null)

  const loadMorePosts = useCallback(() => {
    if (loading || !hasMore) return

    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      const newPosts = dummyPosts.map((post) => ({
        ...post,
        id: post.id + posts.length,
        timestamp: `${Math.floor(Math.random() * 24) + 1}h`,
      }))

      setPosts((prev) => [...prev, ...newPosts])
      setLoading(false)

      // Stop loading more after 30 posts for demo
      if (posts.length > 30) {
        setHasMore(false)
      }
    }, 1000)
  }, [loading, hasMore, posts.length])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          loadMorePosts()
        }
      },
      { threshold: 0.1 },
    )

    if (observerRef.current) {
      observer.observe(observerRef.current)
    }

    return () => observer.disconnect()
  }, [loadMorePosts, hasMore, loading])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleLike = (postId: number) => {
    setPosts(
      posts.map((post) =>
        post.id === postId
          ? { ...post, liked: !post.liked, likes: post.liked ? post.likes - 1 : post.likes + 1 }
          : post,
      ),
    )
  }

  const handleRetweet = (postId: number) => {
    setPosts(
      posts.map((post) =>
        post.id === postId
          ? { ...post, retweeted: !post.retweeted, retweets: post.retweeted ? post.retweets - 1 : post.retweets + 1 }
          : post,
      ),
    )
  }

  const handlePost = () => {
    if (newPost.trim()) {
      const post = {
        id: posts.length + 1000, // Avoid ID conflicts
        user: {
          name: user?.name || "You",
          username: user?.username || "you",
          avatar: user?.avatar || "/abstract-geometric-shapes.png",
          verified: user?.verified || false,
        },
        content: newPost,
        timestamp: "now",
        likes: 0,
        retweets: 0,
        replies: 0,
        liked: false,
        retweeted: false,
      }
      setPosts([post, ...posts])
      setNewPost("")
      scrollToTop()
    }
  }

  const sidebarItems = [
    { icon: Home, label: "Home", active: true },
    { icon: Search, label: "Explore" },
    { icon: Bell, label: "Notifications", hasNotification: unreadCount > 0, notificationCount: unreadCount },
    { icon: Mail, label: "Messages", hasNotification: totalUnreadCount > 0, notificationCount: totalUnreadCount },
    { icon: Bookmark, label: "Bookmarks" },
    { icon: User, label: "Profile" },
    { icon: Settings, label: "Settings" },
  ]

  const MobileSidebar = () => (
    <div className={`fixed inset-0 z-50 lg:hidden ${mobileMenuOpen ? "block" : "hidden"}`}>
      <div className="fixed inset-0 bg-black/50" onClick={() => setMobileMenuOpen(false)} />
      <div className="fixed left-0 top-0 h-full w-80 bg-background border-r border-border/50 p-6 overflow-y-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-foreground to-accent bg-clip-text text-transparent">
            Social
          </h1>
          <Button variant="ghost" size="sm" onClick={() => setMobileMenuOpen(false)}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <nav className="space-y-1 mb-8">
          {sidebarItems.map((item) => (
            <div key={item.label} className="relative">
              <Button
                variant={item.active ? "default" : "ghost"}
                className={`w-full justify-start gap-4 text-base py-3 px-4 rounded-xl transition-all duration-200 ${
                  item.active ? "bg-accent text-accent-foreground" : "hover:bg-muted/80"
                }`}
                asChild={
                  item.label === "Profile" ||
                  item.label === "Notifications" ||
                  item.label === "Messages" ||
                  item.label === "Explore"
                }
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label === "Profile" ? (
                  <Link href={`/profile/${user?.username}`}>
                    <item.icon className="h-5 w-5" />
                    {item.label}
                  </Link>
                ) : item.label === "Notifications" ? (
                  <Link href="/notifications">
                    <item.icon className="h-5 w-5" />
                    {item.label}
                    {item.notificationCount && item.notificationCount > 0 && (
                      <Badge className="ml-auto notification-badge text-xs px-2 py-1">
                        {item.notificationCount > 99 ? "99+" : item.notificationCount}
                      </Badge>
                    )}
                  </Link>
                ) : item.label === "Messages" ? (
                  <Link href="/messages">
                    <item.icon className="h-5 w-5" />
                    {item.label}
                    {item.notificationCount && item.notificationCount > 0 && (
                      <Badge className="ml-auto notification-badge text-xs px-2 py-1">
                        {item.notificationCount > 99 ? "99+" : item.notificationCount}
                      </Badge>
                    )}
                  </Link>
                ) : item.label === "Explore" ? (
                  <Link href="/explore">
                    <item.icon className="h-5 w-5" />
                    {item.label}
                  </Link>
                ) : (
                  <>
                    <item.icon className="h-5 w-5" />
                    {item.label}
                  </>
                )}
              </Button>
            </div>
          ))}
        </nav>

        <Button
          className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold py-3 rounded-xl text-base shadow-lg"
          onClick={() => setMobileMenuOpen(false)}
        >
          <Sparkles className="h-4 w-4 mr-2" />
          Post
        </Button>

        <div className="mt-8 pt-6 border-t border-border/50">
          <Link href={`/profile/${user?.username}`} className="block" onClick={() => setMobileMenuOpen(false)}>
            <div className="flex items-center gap-3 mb-4 hover:bg-muted/60 rounded-xl p-3 transition-all duration-200">
              <Avatar className="h-10 w-10 ring-2 ring-accent/20">
                <AvatarImage src={user?.avatar || "/placeholder.svg"} />
                <AvatarFallback className="bg-accent/10 text-accent font-semibold">{user?.name?.[0]}</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="font-bold truncate">{user?.name}</p>
                <p className="text-sm text-muted-foreground truncate">@{user?.username}</p>
              </div>
            </div>
          </Link>
          <Button
            variant="outline"
            size="sm"
            className="w-full bg-transparent border-border/50 hover:bg-muted/60 rounded-xl transition-all duration-200"
            onClick={() => {
              logout()
              setMobileMenuOpen(false)
            }}
          >
            <LogOut className="h-4 w-4 mr-2" />
            Sign out
          </Button>
        </div>
      </div>
    </div>
  )

  return (
    <AuthGuard>
      <div className="min-h-screen bg-background">
        <MobileSidebar />

        <div className="max-w-7xl mx-auto flex">
          {/* Desktop Sidebar */}
          <div className="hidden lg:block w-72 p-6 border-r border-border/50">
            <div className="mb-10">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-foreground to-accent bg-clip-text text-transparent">
                Social
              </h1>
            </div>
            <nav className="space-y-1">
              {sidebarItems.map((item) => (
                <div key={item.label} className="relative">
                  <Button
                    variant={item.active ? "default" : "ghost"}
                    className={`w-full justify-start gap-4 text-lg py-4 px-6 rounded-2xl transition-all duration-200 hover:scale-[1.02] ${
                      item.active ? "bg-accent text-accent-foreground shadow-lg" : "hover:bg-muted/80 hover-accent"
                    }`}
                    asChild={
                      item.label === "Profile" ||
                      item.label === "Notifications" ||
                      item.label === "Messages" ||
                      item.label === "Explore"
                    }
                  >
                    {item.label === "Profile" ? (
                      <Link href={`/profile/${user?.username}`}>
                        <item.icon className="h-6 w-6" />
                        {item.label}
                      </Link>
                    ) : item.label === "Notifications" ? (
                      <Link href="/notifications">
                        <item.icon className="h-6 w-6" />
                        {item.label}
                        {item.notificationCount && item.notificationCount > 0 && (
                          <Badge className="ml-auto notification-badge text-xs px-2 py-1">
                            {item.notificationCount > 99 ? "99+" : item.notificationCount}
                          </Badge>
                        )}
                      </Link>
                    ) : item.label === "Messages" ? (
                      <Link href="/messages">
                        <item.icon className="h-6 w-6" />
                        {item.label}
                        {item.notificationCount && item.notificationCount > 0 && (
                          <Badge className="ml-auto notification-badge text-xs px-2 py-1">
                            {item.notificationCount > 99 ? "99+" : item.notificationCount}
                          </Badge>
                        )}
                      </Link>
                    ) : item.label === "Explore" ? (
                      <Link href="/explore">
                        <item.icon className="h-6 w-6" />
                        {item.label}
                      </Link>
                    ) : (
                      <>
                        <item.icon className="h-6 w-6" />
                        {item.label}
                      </>
                    )}
                  </Button>
                  {item.hasNotification && !["Notifications", "Messages"].includes(item.label) && (
                    <div className="absolute top-2 right-2 w-3 h-3 bg-accent rounded-full animate-pulse" />
                  )}
                </div>
              ))}
            </nav>
            <Button className="w-full mt-10 bg-accent hover:bg-accent/90 text-accent-foreground font-bold py-4 rounded-2xl text-lg shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-[1.02]">
              <Sparkles className="h-5 w-5 mr-2" />
              Post
            </Button>

            <div className="mt-10 pt-6 border-t border-border/50">
              <Link href={`/profile/${user?.username}`} className="block">
                <div className="flex items-center gap-4 mb-6 hover:bg-muted/60 rounded-2xl p-4 transition-all duration-200 hover:scale-[1.01]">
                  <Avatar className="h-12 w-12 ring-2 ring-accent/20">
                    <AvatarImage src={user?.avatar || "/placeholder.svg"} />
                    <AvatarFallback className="bg-accent/10 text-accent font-semibold">
                      {user?.name?.[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-lg truncate">{user?.name}</p>
                    <p className="text-sm text-muted-foreground truncate">@{user?.username}</p>
                  </div>
                </div>
              </Link>
              <Button
                variant="outline"
                size="sm"
                className="w-full bg-transparent border-border/50 hover:bg-muted/60 rounded-xl transition-all duration-200"
                onClick={logout}
              >
                <LogOut className="h-4 w-4 mr-2" />
                Sign out
              </Button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 max-w-full lg:max-w-2xl border-r border-border/50">
            {/* Header */}
            <div className="sticky top-0 bg-background/95 backdrop-blur-xl border-b border-border/50 p-4 lg:p-6 z-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Button variant="ghost" size="sm" className="lg:hidden p-2" onClick={() => setMobileMenuOpen(true)}>
                    <Menu className="h-5 w-5" />
                  </Button>
                  <h2 className="text-xl lg:text-2xl font-bold">Home</h2>
                </div>
                <Button variant="ghost" size="sm" className="lg:hidden p-2" onClick={scrollToTop}>
                  <Sparkles className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Compose Tweet */}
            <div className="border-b border-border/50 p-4 lg:p-6">
              <div className="flex gap-3 lg:gap-4">
                <Avatar className="h-10 w-10 lg:h-12 lg:w-12 ring-2 ring-accent/20">
                  <AvatarImage src={user?.avatar || "/placeholder.svg"} />
                  <AvatarFallback className="bg-accent/10 text-accent font-semibold">{user?.name?.[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <Textarea
                    placeholder="What's happening?"
                    value={newPost}
                    onChange={(e) => setNewPost(e.target.value)}
                    className="border-none resize-none text-lg lg:text-xl placeholder:text-muted-foreground focus-visible:ring-0 bg-transparent min-h-[80px] lg:min-h-[120px]"
                    rows={isMobile ? 2 : 3}
                  />
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mt-4 lg:mt-6">
                    <div
                      className={`text-sm transition-colors ${
                        280 - newPost.length < 20 ? "text-destructive" : "text-muted-foreground"
                      }`}
                    >
                      {280 - newPost.length} characters remaining
                    </div>
                    <Button
                      onClick={handlePost}
                      disabled={!newPost.trim()}
                      className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold rounded-2xl px-6 lg:px-8 py-2 shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto"
                    >
                      Post
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Posts Feed */}
            <div>
              {posts.map((post, index) => (
                <Card
                  key={post.id}
                  className="border-0 border-b border-border/50 rounded-none hover:bg-muted/30 transition-colors duration-200 animate-fade-in"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <CardContent className="p-4 lg:p-6">
                    <div className="flex gap-3 lg:gap-4">
                      <Link href={`/profile/${post.user.username}`}>
                        <Avatar className="h-10 w-10 lg:h-12 lg:w-12 hover:opacity-80 transition-all duration-200 hover:scale-105 ring-2 ring-transparent hover:ring-accent/20">
                          <AvatarImage src={post.user.avatar || "/placeholder.svg"} />
                          <AvatarFallback className="bg-accent/10 text-accent font-semibold">
                            {post.user.name[0]}
                          </AvatarFallback>
                        </Avatar>
                      </Link>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2 lg:mb-3">
                          <Link
                            href={`/profile/${post.user.username}`}
                            className="font-bold text-base lg:text-lg hover:underline transition-colors hover:text-accent truncate"
                          >
                            {post.user.name}
                          </Link>
                          {post.user.verified && (
                            <Badge
                              variant="secondary"
                              className="bg-accent text-accent-foreground px-1.5 lg:px-2 py-0.5 lg:py-1 rounded-full text-xs flex-shrink-0"
                            >
                              ✓
                            </Badge>
                          )}
                          <Link
                            href={`/profile/${post.user.username}`}
                            className="text-muted-foreground hover:underline hover:text-accent transition-colors text-sm lg:text-base truncate"
                          >
                            @{post.user.username}
                          </Link>
                          <span className="text-muted-foreground hidden sm:inline">·</span>
                          <span className="text-muted-foreground text-sm lg:text-base hidden sm:inline">
                            {post.timestamp}
                          </span>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="ml-auto hover:bg-muted/60 rounded-full p-1 lg:p-2"
                          >
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </div>
                        <p className="mb-4 lg:mb-6 leading-relaxed text-base lg:text-lg">{post.content}</p>
                        <div className="flex items-center justify-between max-w-full lg:max-w-lg">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-muted-foreground hover:text-accent hover:bg-accent/10 rounded-full px-2 lg:px-4 py-2 transition-all duration-200 min-w-[44px] min-h-[44px] lg:min-w-auto lg:min-h-auto"
                          >
                            <MessageCircle className="h-4 w-4 lg:h-5 lg:w-5 lg:mr-2" />
                            <span className="hidden sm:inline">{post.replies}</span>
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className={`hover:bg-accent/10 rounded-full px-2 lg:px-4 py-2 transition-all duration-200 min-w-[44px] min-h-[44px] lg:min-w-auto lg:min-h-auto ${
                              post.retweeted ? "text-accent bg-accent/10" : "text-muted-foreground hover:text-accent"
                            }`}
                            onClick={() => handleRetweet(post.id)}
                          >
                            <Repeat2 className="h-4 w-4 lg:h-5 lg:w-5 lg:mr-2" />
                            <span className="hidden sm:inline">{post.retweets}</span>
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className={`hover:bg-red-50 rounded-full px-2 lg:px-4 py-2 transition-all duration-200 min-w-[44px] min-h-[44px] lg:min-w-auto lg:min-h-auto ${
                              post.liked ? "text-red-500 bg-red-50" : "text-muted-foreground hover:text-red-500"
                            }`}
                            onClick={() => handleLike(post.id)}
                          >
                            <Heart className={`h-4 w-4 lg:h-5 lg:w-5 lg:mr-2 ${post.liked ? "fill-current" : ""}`} />
                            <span className="hidden sm:inline">{post.likes}</span>
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-muted-foreground hover:text-accent hover:bg-accent/10 rounded-full px-2 lg:px-4 py-2 transition-all duration-200 min-w-[44px] min-h-[44px] lg:min-w-auto lg:min-h-auto"
                          >
                            <Share className="h-4 w-4 lg:h-5 lg:w-5" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {loading && (
                <div className="p-8 text-center">
                  <div className="inline-flex items-center gap-2 text-muted-foreground">
                    <div className="w-4 h-4 border-2 border-accent border-t-transparent rounded-full animate-spin"></div>
                    Loading more posts...
                  </div>
                </div>
              )}

              <div ref={observerRef} className="h-4" />

              {!hasMore && posts.length > 6 && (
                <div className="p-8 text-center text-muted-foreground">You've reached the end! 🎉</div>
              )}
            </div>
          </div>

          {/* Right Sidebar - Hidden on mobile and tablet */}
          <div className="hidden xl:block w-80 p-6">
            <Card className="mb-6 border-border/50 shadow-sm hover:shadow-md transition-shadow duration-200">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-6">
                  <TrendingUp className="h-6 w-6 text-accent" />
                  <h3 className="font-bold text-xl">What's happening</h3>
                </div>
                <div className="space-y-4">
                  <div className="hover:bg-muted/50 rounded-xl p-3 transition-colors cursor-pointer">
                    <p className="text-sm text-muted-foreground">Trending in Technology</p>
                    <p className="font-bold text-lg">#WebDevelopment</p>
                    <p className="text-sm text-muted-foreground">42.1K posts</p>
                  </div>
                  <Separator className="opacity-50" />
                  <div className="hover:bg-muted/50 rounded-xl p-3 transition-colors cursor-pointer">
                    <p className="text-sm text-muted-foreground">Trending</p>
                    <p className="font-bold text-lg">#BlackAndWhiteDesign</p>
                    <p className="text-sm text-muted-foreground">18.3K posts</p>
                  </div>
                  <Separator className="opacity-50" />
                  <div className="hover:bg-muted/50 rounded-xl p-3 transition-colors cursor-pointer">
                    <p className="text-sm text-muted-foreground">Technology · Trending</p>
                    <p className="font-bold text-lg">Next.js 15</p>
                    <p className="text-sm text-muted-foreground">25.7K posts</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 shadow-sm hover:shadow-md transition-shadow duration-200">
              <CardContent className="p-6">
                <h3 className="font-bold text-xl mb-6">Who to follow</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Link
                      href="/profile/reactjs"
                      className="flex items-center gap-3 hover:bg-muted/50 rounded-xl p-3 flex-1 transition-all duration-200 hover:scale-[1.01]"
                    >
                      <Avatar className="h-12 w-12 ring-2 ring-accent/20">
                        <AvatarImage src="/developer-working.png" />
                        <AvatarFallback className="bg-accent/10 text-accent font-semibold">Dev</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-bold text-lg">React</p>
                        <p className="text-sm text-muted-foreground">@reactjs</p>
                      </div>
                    </Link>
                    <Button
                      variant="outline"
                      size="sm"
                      className="rounded-2xl bg-transparent border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-all duration-200 ml-2"
                    >
                      Follow
                    </Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <Link
                      href="/profile/tailwindcss"
                      className="flex items-center gap-3 hover:bg-muted/50 rounded-xl p-3 flex-1 transition-all duration-200 hover:scale-[1.01]"
                    >
                      <Avatar className="h-12 w-12 ring-2 ring-accent/20">
                        <AvatarImage src="/diverse-designers-brainstorming.png" />
                        <AvatarFallback className="bg-accent/10 text-accent font-semibold">UI</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-bold text-lg">Tailwind CSS</p>
                        <p className="text-sm text-muted-foreground">@tailwindcss</p>
                      </div>
                    </Link>
                    <Button
                      variant="outline"
                      size="sm"
                      className="rounded-2xl bg-transparent border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-all duration-200 ml-2"
                    >
                      Follow
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AuthGuard>
  )
}
