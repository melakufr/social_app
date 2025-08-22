"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { AuthGuard } from "@/components/auth/auth-guard"
import { EditProfileDialog } from "@/components/profile/edit-profile-dialog"
import { useAuthStore } from "@/lib/auth-store"
import { useUserStore } from "@/lib/user-store"
import {
  ArrowLeft,
  Calendar,
  Heart,
  MessageCircle,
  Repeat2,
  Share,
  MoreHorizontal,
  UserPlus,
  UserMinus,
} from "lucide-react"

export default function ProfilePage() {
  const params = useParams()
  const router = useRouter()
  const username = params.username as string
  const { user: currentUser } = useAuthStore()
  const { getUserByUsername, getUserPosts, followUser, unfollowUser, isFollowing } = useUserStore()

  const profileUser = getUserByUsername(username)
  const userPosts = profileUser ? getUserPosts(profileUser.id) : []
  const [following, setFollowing] = useState(profileUser ? isFollowing(profileUser.id) : false)
  const [posts, setPosts] = useState(userPosts)

  if (!profileUser) {
    return (
      <AuthGuard>
        <div className="min-h-screen bg-background flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-2">User not found</h1>
            <p className="text-muted-foreground mb-4">The user you're looking for doesn't exist.</p>
            <Button onClick={() => router.push("/")}>Go back home</Button>
          </div>
        </div>
      </AuthGuard>
    )
  }

  const isOwnProfile = currentUser?.id === profileUser.id

  const handleFollow = () => {
    if (following) {
      unfollowUser(profileUser.id)
    } else {
      followUser(profileUser.id)
    }
    setFollowing(!following)
  }

  const handleLike = (postId: string) => {
    setPosts(
      posts.map((post) =>
        post.id === postId
          ? { ...post, liked: !post.liked, likes: post.liked ? post.likes - 1 : post.likes + 1 }
          : post,
      ),
    )
  }

  const handleRetweet = (postId: string) => {
    setPosts(
      posts.map((post) =>
        post.id === postId
          ? { ...post, retweeted: !post.retweeted, retweets: post.retweeted ? post.retweets - 1 : post.retweets + 1 }
          : post,
      ),
    )
  }

  return (
    <AuthGuard>
      <div className="min-h-screen bg-background">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="sticky top-0 bg-background/80 backdrop-blur-md border-b border-border p-4">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={() => router.back()} className="rounded-full">
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <div>
                <h1 className="text-xl font-bold">{profileUser.name}</h1>
                <p className="text-sm text-muted-foreground">{posts.length} posts</p>
              </div>
            </div>
          </div>

          {/* Profile Header */}
          <div className="border-b border-border">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <Avatar className="h-32 w-32">
                  <AvatarImage src={profileUser.avatar || "/placeholder.svg"} />
                  <AvatarFallback className="text-2xl">{profileUser.name[0]}</AvatarFallback>
                </Avatar>
                <div className="flex gap-2">
                  {isOwnProfile ? (
                    <EditProfileDialog />
                  ) : (
                    <Button
                      variant={following ? "outline" : "default"}
                      size="sm"
                      className={`rounded-full ${!following ? "bg-accent hover:bg-accent/90 text-accent-foreground" : ""}`}
                      onClick={handleFollow}
                    >
                      {following ? (
                        <>
                          <UserMinus className="h-4 w-4 mr-2" />
                          Unfollow
                        </>
                      ) : (
                        <>
                          <UserPlus className="h-4 w-4 mr-2" />
                          Follow
                        </>
                      )}
                    </Button>
                  )}
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <h2 className="text-2xl font-bold">{profileUser.name}</h2>
                  {profileUser.verified && (
                    <Badge variant="secondary" className="bg-accent text-accent-foreground">
                      ✓
                    </Badge>
                  )}
                </div>
                <p className="text-muted-foreground">@{profileUser.username}</p>
                {profileUser.bio && <p className="leading-relaxed">{profileUser.bio}</p>}
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    Joined {profileUser.joinedDate}
                  </div>
                </div>
                <div className="flex items-center gap-6 text-sm">
                  <div>
                    <span className="font-bold text-foreground">{profileUser.following.toLocaleString()}</span>
                    <span className="text-muted-foreground ml-1">Following</span>
                  </div>
                  <div>
                    <span className="font-bold text-foreground">{profileUser.followers.toLocaleString()}</span>
                    <span className="text-muted-foreground ml-1">Followers</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Profile Navigation */}
            <div className="flex border-b border-border">
              <Button variant="ghost" className="flex-1 rounded-none border-b-2 border-accent py-4">
                Posts
              </Button>
              <Button variant="ghost" className="flex-1 rounded-none py-4 text-muted-foreground">
                Replies
              </Button>
              <Button variant="ghost" className="flex-1 rounded-none py-4 text-muted-foreground">
                Media
              </Button>
              <Button variant="ghost" className="flex-1 rounded-none py-4 text-muted-foreground">
                Likes
              </Button>
            </div>
          </div>

          {/* Posts */}
          <div>
            {posts.length === 0 ? (
              <div className="p-8 text-center">
                <p className="text-muted-foreground">No posts yet</p>
              </div>
            ) : (
              posts.map((post) => (
                <Card key={post.id} className="border-0 border-b border-border rounded-none">
                  <CardContent className="p-4">
                    <div className="flex gap-3">
                      <Avatar>
                        <AvatarImage src={profileUser.avatar || "/placeholder.svg"} />
                        <AvatarFallback>{profileUser.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-bold">{profileUser.name}</span>
                          {profileUser.verified && (
                            <Badge variant="secondary" className="bg-accent text-accent-foreground">
                              ✓
                            </Badge>
                          )}
                          <span className="text-muted-foreground">@{profileUser.username}</span>
                          <span className="text-muted-foreground">·</span>
                          <span className="text-muted-foreground">{post.timestamp}</span>
                          <Button variant="ghost" size="sm" className="ml-auto">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </div>
                        <p className="mb-4 leading-relaxed">{post.content}</p>
                        <div className="flex items-center justify-between max-w-md">
                          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-accent">
                            <MessageCircle className="h-4 w-4 mr-2" />
                            {post.replies}
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className={`text-muted-foreground hover:text-accent ${post.retweeted ? "text-accent" : ""}`}
                            onClick={() => handleRetweet(post.id)}
                          >
                            <Repeat2 className="h-4 w-4 mr-2" />
                            {post.retweets}
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className={`text-muted-foreground hover:text-red-500 ${post.liked ? "text-red-500" : ""}`}
                            onClick={() => handleLike(post.id)}
                          >
                            <Heart className={`h-4 w-4 mr-2 ${post.liked ? "fill-current" : ""}`} />
                            {post.likes}
                          </Button>
                          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-accent">
                            <Share className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>
    </AuthGuard>
  )
}
