"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { AuthGuard } from "@/components/auth/auth-guard"
import { useNotificationsStore } from "@/lib/notifications-store"
import { Heart, Repeat2, UserPlus, AtSign, MessageCircle, ArrowLeft, Settings } from "lucide-react"

const getNotificationIcon = (type: string) => {
  switch (type) {
    case "like":
      return <Heart className="h-5 w-5 text-red-500 fill-current" />
    case "retweet":
      return <Repeat2 className="h-5 w-5 text-accent" />
    case "follow":
      return <UserPlus className="h-5 w-5 text-accent" />
    case "mention":
      return <AtSign className="h-5 w-5 text-accent" />
    case "reply":
      return <MessageCircle className="h-5 w-5 text-accent" />
    default:
      return null
  }
}

const getNotificationText = (type: string, fromUser: any, content?: string, postContent?: string) => {
  switch (type) {
    case "like":
      return (
        <div>
          <span className="font-semibold">{fromUser.name}</span> liked your post
          {postContent && <p className="text-muted-foreground mt-1 text-sm">"{postContent.slice(0, 100)}..."</p>}
        </div>
      )
    case "retweet":
      return (
        <div>
          <span className="font-semibold">{fromUser.name}</span> retweeted your post
          {postContent && <p className="text-muted-foreground mt-1 text-sm">"{postContent.slice(0, 100)}..."</p>}
        </div>
      )
    case "follow":
      return (
        <div>
          <span className="font-semibold">{fromUser.name}</span> started following you
        </div>
      )
    case "mention":
      return (
        <div>
          <span className="font-semibold">{fromUser.name}</span> mentioned you
          {content && <p className="text-muted-foreground mt-1 text-sm">"{content}"</p>}
        </div>
      )
    case "reply":
      return (
        <div>
          <span className="font-semibold">{fromUser.name}</span> replied to your post
          {content && <p className="text-muted-foreground mt-1 text-sm">"{content}"</p>}
        </div>
      )
    default:
      return null
  }
}

export default function NotificationsPage() {
  const { notifications, markAsRead, markAllAsRead, unreadCount } = useNotificationsStore()
  const [filter, setFilter] = useState<"all" | "unread">("all")

  const filteredNotifications = filter === "unread" ? notifications.filter((n) => !n.read) : notifications

  const handleNotificationClick = (id: string) => {
    markAsRead(id)
  }

  return (
    <AuthGuard>
      <div className="min-h-screen bg-background">
        <div className="max-w-2xl mx-auto border-x border-border/50">
          {/* Header */}
          <div className="sticky top-0 bg-background/95 backdrop-blur-xl border-b border-border/50 p-4 z-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Link href="/">
                  <Button variant="ghost" size="sm" className="rounded-full p-2">
                    <ArrowLeft className="h-5 w-5" />
                  </Button>
                </Link>
                <div>
                  <h1 className="text-2xl font-bold">Notifications</h1>
                  {unreadCount > 0 && <p className="text-sm text-muted-foreground">{unreadCount} new notifications</p>}
                </div>
              </div>
              <Button variant="ghost" size="sm" className="rounded-full p-2">
                <Settings className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="border-b border-border/50">
            <div className="flex">
              <Button
                variant="ghost"
                className={`flex-1 rounded-none py-4 ${filter === "all" ? "border-b-2 border-accent text-accent" : ""}`}
                onClick={() => setFilter("all")}
              >
                All
              </Button>
              <Button
                variant="ghost"
                className={`flex-1 rounded-none py-4 relative ${filter === "unread" ? "border-b-2 border-accent text-accent" : ""}`}
                onClick={() => setFilter("unread")}
              >
                Unread
                {unreadCount > 0 && <Badge className="ml-2 notification-badge text-xs px-2 py-1">{unreadCount}</Badge>}
              </Button>
            </div>
          </div>

          {/* Mark All Read Button */}
          {unreadCount > 0 && (
            <div className="p-4 border-b border-border/50">
              <Button variant="outline" size="sm" onClick={markAllAsRead} className="rounded-full bg-transparent">
                Mark all as read
              </Button>
            </div>
          )}

          {/* Notifications List */}
          <div>
            {filteredNotifications.length === 0 ? (
              <div className="p-8 text-center">
                <div className="text-muted-foreground">
                  {filter === "unread" ? "No unread notifications" : "No notifications yet"}
                </div>
              </div>
            ) : (
              filteredNotifications.map((notification, index) => (
                <Card
                  key={notification.id}
                  className={`border-0 border-b border-border/50 rounded-none cursor-pointer transition-all duration-200 hover:bg-muted/30 animate-fade-in ${
                    !notification.read ? "bg-accent/5 border-l-4 border-l-accent" : ""
                  }`}
                  style={{ animationDelay: `${index * 0.05}s` }}
                  onClick={() => handleNotificationClick(notification.id)}
                >
                  <CardContent className="p-6">
                    <div className="flex gap-4">
                      <div className="flex-shrink-0">{getNotificationIcon(notification.type)}</div>
                      <div className="flex gap-3 flex-1">
                        <Link href={`/profile/${notification.fromUser.username}`}>
                          <Avatar className="h-10 w-10 hover:opacity-80 transition-opacity">
                            <AvatarImage src={notification.fromUser.avatar || "/placeholder.svg"} />
                            <AvatarFallback className="bg-accent/10 text-accent font-semibold">
                              {notification.fromUser.name[0]}
                            </AvatarFallback>
                          </Avatar>
                        </Link>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              {notification.fromUser.verified && (
                                <Badge
                                  variant="secondary"
                                  className="bg-accent text-accent-foreground px-2 py-1 rounded-full text-xs"
                                >
                                  ✓
                                </Badge>
                              )}
                              <span className="text-sm text-muted-foreground">@{notification.fromUser.username}</span>
                              <span className="text-muted-foreground">·</span>
                              <span className="text-sm text-muted-foreground">{notification.timestamp}</span>
                            </div>
                            {!notification.read && <div className="w-2 h-2 bg-accent rounded-full" />}
                          </div>
                          <div className="text-foreground">
                            {getNotificationText(
                              notification.type,
                              notification.fromUser,
                              notification.content,
                              notification.postContent,
                            )}
                          </div>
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
