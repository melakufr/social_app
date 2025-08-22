"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { AuthGuard } from "@/components/auth/auth-guard"
import { useAuthStore } from "@/lib/auth-store"
import { useMessagesStore } from "@/lib/messages-store"
import { ArrowLeft, Send, Search, Phone, Video, Info } from "lucide-react"
import { useIsMobile } from "@/hooks/use-mobile"

export default function MessagesPage() {
  const { user } = useAuthStore()
  const {
    conversations,
    activeConversation,
    setActiveConversation,
    sendMessage,
    getConversationMessages,
    totalUnreadCount,
  } = useMessagesStore()

  const [newMessage, setNewMessage] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const [showConversations, setShowConversations] = useState(true)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const isMobile = useIsMobile()

  useEffect(() => {
    if (isMobile && activeConversation) {
      setShowConversations(false)
    }
  }, [activeConversation, isMobile])

  const activeConv = conversations.find((c) => c.id === activeConversation)
  const messages = activeConversation ? getConversationMessages(activeConversation) : []

  const filteredConversations = conversations
    .filter((conv) => {
      const otherParticipant = conv.participants.find((p) => p.id !== "current-user")
      return (
        otherParticipant?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        otherParticipant?.username.toLowerCase().includes(searchQuery.toLowerCase())
      )
    })
    .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = () => {
    if (newMessage.trim() && activeConversation && activeConv) {
      const otherParticipant = activeConv.participants.find((p) => p.id !== "current-user")
      if (otherParticipant) {
        sendMessage(activeConversation, newMessage, "current-user", otherParticipant.id)
        setNewMessage("")
      }
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const formatTime = (timestamp: string) => {
    if (timestamp === "now") return "now"
    return timestamp
  }

  return (
    <AuthGuard>
      <div className="min-h-screen bg-background">
        <div className="max-w-6xl mx-auto flex h-screen">
          {/* Conversations List */}
          <div
            className={`${isMobile ? "w-full" : "w-80"} ${isMobile && !showConversations ? "hidden" : "flex"} border-r border-border/50 flex-col`}
          >
            {/* Header */}
            <div className="p-4 lg:p-6 border-b border-border/50">
              <div className="flex items-center justify-between mb-4">
                <Link href="/">
                  <Button variant="ghost" size="sm" className="rounded-full p-2">
                    <ArrowLeft className="h-5 w-5" />
                  </Button>
                </Link>
                <h1 className="text-xl lg:text-2xl font-bold">Messages</h1>
                <div className="w-10" />
              </div>

              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search conversations"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 rounded-2xl bg-muted/50 border-0"
                />
              </div>
            </div>

            {/* Conversations */}
            <div className="flex-1 overflow-y-auto">
              {filteredConversations.length === 0 ? (
                <div className="p-6 text-center text-muted-foreground">
                  {searchQuery ? "No conversations found" : "No messages yet"}
                </div>
              ) : (
                filteredConversations.map((conversation, index) => {
                  const otherParticipant = conversation.participants.find((p) => p.id !== "current-user")
                  if (!otherParticipant) return null

                  return (
                    <div
                      key={conversation.id}
                      className={`p-3 lg:p-4 border-b border-border/50 cursor-pointer transition-all duration-200 hover:bg-muted/50 animate-fade-in ${
                        activeConversation === conversation.id ? "bg-accent/10 border-r-4 border-r-accent" : ""
                      }`}
                      style={{ animationDelay: `${index * 0.05}s` }}
                      onClick={() => {
                        setActiveConversation(conversation.id)
                        if (isMobile) setShowConversations(false)
                      }}
                    >
                      <div className="flex gap-3">
                        <div className="relative">
                          <Avatar className="h-12 w-12 ring-2 ring-accent/20">
                            <AvatarImage src={otherParticipant.avatar || "/placeholder.svg"} />
                            <AvatarFallback className="bg-accent/10 text-accent font-semibold">
                              {otherParticipant.name[0]}
                            </AvatarFallback>
                          </Avatar>
                          {conversation.unreadCount > 0 && (
                            <div className="absolute -top-1 -right-1 w-5 h-5 bg-accent rounded-full flex items-center justify-center">
                              <span className="text-xs text-white font-bold">
                                {conversation.unreadCount > 9 ? "9+" : conversation.unreadCount}
                              </span>
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center gap-2">
                              <span className="font-bold truncate">{otherParticipant.name}</span>
                              {otherParticipant.verified && (
                                <Badge
                                  variant="secondary"
                                  className="bg-accent text-accent-foreground px-1 py-0 text-xs"
                                >
                                  ✓
                                </Badge>
                              )}
                            </div>
                            <span className="text-xs text-muted-foreground">{conversation.lastMessage?.timestamp}</span>
                          </div>
                          <p className="text-sm text-muted-foreground truncate">@{otherParticipant.username}</p>
                          {conversation.lastMessage && (
                            <p
                              className={`text-sm truncate mt-1 ${
                                conversation.unreadCount > 0 ? "font-semibold text-foreground" : "text-muted-foreground"
                              }`}
                            >
                              {conversation.lastMessage.senderId === "current-user" ? "You: " : ""}
                              {conversation.lastMessage.content}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })
              )}
            </div>
          </div>

          {/* Chat Area */}
          <div className={`flex-1 flex-col ${isMobile && showConversations ? "hidden" : "flex"}`}>
            {activeConv ? (
              <>
                {/* Chat Header */}
                <div className="p-4 lg:p-6 border-b border-border/50 bg-background/95 backdrop-blur-xl">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {isMobile && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="p-2 mr-2"
                          onClick={() => setShowConversations(true)}
                        >
                          <ArrowLeft className="h-5 w-5" />
                        </Button>
                      )}
                      <Avatar className="h-8 w-8 lg:h-10 lg:w-10 ring-2 ring-accent/20">
                        <AvatarImage
                          src={
                            activeConv.participants.find((p) => p.id !== "current-user")?.avatar || "/placeholder.svg"
                          }
                        />
                        <AvatarFallback className="bg-accent/10 text-accent font-semibold">
                          {activeConv.participants.find((p) => p.id !== "current-user")?.name[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                          <h2 className="font-bold text-sm lg:text-base">
                            {activeConv.participants.find((p) => p.id !== "current-user")?.name}
                          </h2>
                          {activeConv.participants.find((p) => p.id !== "current-user")?.verified && (
                            <Badge variant="secondary" className="bg-accent text-accent-foreground px-2 py-1 text-xs">
                              ✓
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs lg:text-sm text-muted-foreground">
                          @{activeConv.participants.find((p) => p.id !== "current-user")?.username}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 lg:gap-2">
                      <Button variant="ghost" size="sm" className="rounded-full p-2">
                        <Phone className="h-4 w-4 lg:h-5 lg:w-5" />
                      </Button>
                      <Button variant="ghost" size="sm" className="rounded-full p-2">
                        <Video className="h-4 w-4 lg:h-5 lg:w-5" />
                      </Button>
                      <Button variant="ghost" size="sm" className="rounded-full p-2">
                        <Info className="h-4 w-4 lg:h-5 lg:w-5" />
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-3 lg:space-y-4">
                  {messages.map((message, index) => {
                    const isCurrentUser = message.senderId === "current-user"
                    const sender = isCurrentUser
                      ? { name: user?.name || "You", avatar: user?.avatar }
                      : activeConv.participants.find((p) => p.id === message.senderId)

                    return (
                      <div
                        key={message.id}
                        className={`flex gap-3 animate-fade-in ${isCurrentUser ? "flex-row-reverse" : ""}`}
                        style={{ animationDelay: `${index * 0.05}s` }}
                      >
                        <Avatar className="h-8 w-8 ring-2 ring-accent/20">
                          <AvatarImage src={sender?.avatar || "/placeholder.svg"} />
                          <AvatarFallback className="bg-accent/10 text-accent font-semibold text-xs">
                            {sender?.name?.[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div className={`max-w-xs lg:max-w-md ${isCurrentUser ? "text-right" : ""}`}>
                          <div
                            className={`rounded-2xl px-4 py-3 ${
                              isCurrentUser ? "bg-accent text-accent-foreground" : "bg-muted text-foreground"
                            }`}
                          >
                            <p className="text-sm leading-relaxed">{message.content}</p>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">{formatTime(message.timestamp)}</p>
                        </div>
                      </div>
                    )
                  })}
                  <div ref={messagesEndRef} />
                </div>

                {/* Message Input */}
                <div className="p-4 lg:p-6 border-t border-border/50">
                  <div className="flex gap-2 lg:gap-3">
                    <Avatar className="h-8 w-8 lg:h-10 lg:w-10 ring-2 ring-accent/20">
                      <AvatarImage src={user?.avatar || "/placeholder.svg"} />
                      <AvatarFallback className="bg-accent/10 text-accent font-semibold">
                        {user?.name?.[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 flex gap-2">
                      <Input
                        placeholder="Start a new message"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyPress={handleKeyPress}
                        className="flex-1 rounded-2xl bg-muted/50 border-0 focus-visible:ring-2 focus-visible:ring-accent"
                      />
                      <Button
                        onClick={handleSendMessage}
                        disabled={!newMessage.trim()}
                        className="rounded-2xl bg-accent hover:bg-accent/90 text-accent-foreground px-3 lg:px-4 shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-[1.02] disabled:opacity-50 min-w-[44px] min-h-[44px]"
                      >
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              /* No Conversation Selected */
              <div className="flex-1 flex items-center justify-center p-6">
                <div className="text-center">
                  <div className="w-16 h-16 lg:w-24 lg:h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="h-8 w-8 lg:h-12 lg:w-12 text-muted-foreground" />
                  </div>
                  <h2 className="text-lg lg:text-2xl font-bold mb-2">Select a conversation</h2>
                  <p className="text-sm lg:text-base text-muted-foreground">
                    Choose from your existing conversations or start a new one
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </AuthGuard>
  )
}
