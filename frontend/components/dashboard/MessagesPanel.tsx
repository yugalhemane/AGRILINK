"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useAuth } from "@/contexts/AuthContext";
import { useApp } from "@/contexts/AppContext";
import { MessageSquare, Send } from "lucide-react";
import { toast } from "sonner";

interface MessagesProps {
  fullView?: boolean;
}

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:4000";

const MessagesPanel: React.FC<MessagesProps> = ({ fullView = false }) => {
  const { user } = useAuth();
  const { messages, sendMessage, loadMessages, messagesLoading } = useApp();
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user) {
      loadMessages();
    }
  }, [user]);

  // Get unique conversations
  const conversations = React.useMemo(() => {
    if (!user || !messages.length) return [];

    const conversationMap = new Map<string, any>();

    messages.forEach((msg) => {
      const otherUserId =
        msg.senderId === user.id ? msg.receiverId : msg.senderId;
      const otherUserName =
        msg.senderId === user.id
          ? (msg as any).receiverName || "User"
          : (msg as any).senderName || "User";

      if (!conversationMap.has(otherUserId)) {
        conversationMap.set(otherUserId, {
          userId: otherUserId,
          name: otherUserName,
          lastMessage: msg.message,
          timestamp: msg.timestamp,
          unread: !msg.read && msg.receiverId === user.id,
          messages: [],
        });
      }

      const conv = conversationMap.get(otherUserId);
      conv.messages.push(msg);
      if (new Date(msg.timestamp) > new Date(conv.timestamp)) {
        conv.lastMessage = msg.message;
        conv.timestamp = msg.timestamp;
      }
    });

    return Array.from(conversationMap.values()).sort(
      (a, b) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
  }, [messages, user]);

  const selectedConversation =
    conversations.find((c) => c.userId === selectedUserId) || conversations[0];
  const conversationMessages = selectedConversation?.messages || [];

  useEffect(() => {
    if (conversations.length > 0 && !selectedUserId) {
      setSelectedUserId(conversations[0].userId);
    }
  }, [conversations, selectedUserId]);

  if (messagesLoading && messages.length === 0) {
    return (
      <div className={`glass-card rounded-2xl border border-outline-variant/20 bg-surface-container-low/40 p-12 text-center ${fullView ? "h-[600px] flex flex-col items-center justify-center w-full" : "w-full"}`}>
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#68dba9] mx-auto mb-4"></div>
        <p className="text-on-surface-variant text-sm font-inter">Loading messages...</p>
      </div>
    );
  }

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !selectedUserId || !user) return;

    setIsLoading(true);
    try {
      await sendMessage({
        receiverId: selectedUserId,
        message: newMessage.trim(),
      });
      toast.success("Message sent!");
      setNewMessage("");
    } catch (error) {
      toast.error("Failed to send message");
      console.error("Send message error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!fullView) {
    return (
      <div className="glass-card rounded-2xl border border-outline-variant/20 bg-surface-container-low/40 p-5">
        <div className="flex items-center font-outfit font-extrabold text-white text-base mb-5">
          <MessageSquare className="mr-2 h-5 w-5 text-[#68dba9]" />
          Recent Messages
        </div>
        {conversations.length === 0 ? (
          <div className="text-center py-6 text-on-surface-variant text-sm font-inter">
            No messages yet
          </div>
        ) : (
          <>
            <div className="space-y-3">
              {conversations.slice(0, 3).map((conversation) => (
                <div
                  key={conversation.userId}
                  className="flex items-center p-3 border border-outline-variant/10 rounded-xl hover:bg-surface-container-high/40 cursor-pointer transition-all duration-300"
                  onClick={() => setSelectedUserId(conversation.userId)}
                >
                  <Avatar className="h-10 w-10 mr-3 border border-outline-variant/20 shrink-0">
                    <AvatarFallback className="bg-surface-container-high text-white font-bold">
                      {conversation.name
                        .split(" ")
                        .map((n: string) => n[0])
                        .join("")
                        .toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-outfit font-bold text-sm text-white truncate">
                        {conversation.name}
                      </p>
                      <span className="text-[10px] text-on-surface-variant/70 font-inter ml-2 shrink-0">
                        {new Date(
                          conversation.timestamp
                        ).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-xs text-on-surface-variant truncate mt-0.5 font-inter">
                      {conversation.lastMessage}
                    </p>
                  </div>
                  {conversation.unread && (
                    <div className="w-2.5 h-2.5 bg-[#68dba9] rounded-full shadow-lg shadow-[#68dba9]/30 ml-3 shrink-0"></div>
                  )}
                </div>
              ))}
            </div>
            <Button
              variant="outline"
              className="w-full mt-4 border-outline-variant/20 hover:border-[#68dba9]/30 hover:bg-[#68dba9]/10 text-white rounded-xl text-xs font-bold"
            >
              View All Messages
            </Button>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="grid lg:grid-cols-3 gap-6 h-[600px] w-full items-stretch">
      {/* Conversations List */}
      <div className={`${selectedUserId ? "hidden lg:flex" : "flex"} flex-col glass-card rounded-2xl border border-outline-variant/20 bg-surface-container-low/40 h-[550px] lg:h-[600px] w-full overflow-hidden`}>
        <div className="p-5 border-b border-outline-variant/15 flex items-center shrink-0">
          <h2 className="font-outfit font-extrabold text-lg text-white">Messages</h2>
        </div>
        <div className="flex-1 min-h-0">
          <ScrollArea className="h-full">
            <div className="p-3 space-y-1.5">
              {conversations.length === 0 ? (
                <div className="text-center py-12 text-on-surface-variant font-inter">
                  <MessageSquare className="mx-auto h-12 w-12 mb-3 opacity-30 text-on-surface-variant" />
                  <p className="text-sm">No messages yet</p>
                </div>
              ) : (
                conversations.map((conversation) => {
                  const isSelected = selectedUserId === conversation.userId;
                  return (
                    <div
                      key={conversation.userId}
                      className={`p-3.5 rounded-xl cursor-pointer transition-all duration-300 flex items-center border ${
                        isSelected
                          ? "bg-[#68dba9]/10 border-[#68dba9]/35 text-white"
                          : "bg-transparent border-transparent hover:bg-surface-container-high/30 hover:border-outline-variant/10"
                      }`}
                      onClick={() => setSelectedUserId(conversation.userId)}
                    >
                      <Avatar className="h-10 w-10 mr-3 border border-outline-variant/20 shrink-0">
                        <AvatarFallback className="bg-surface-container-high text-white font-bold">
                          {conversation.name
                            .split(" ")
                            .map((n: string) => n[0])
                            .join("")
                            .toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <p className="font-outfit font-bold text-sm text-white truncate">
                            {conversation.name}
                          </p>
                          <span className="text-[10px] text-on-surface-variant/70 font-inter shrink-0">
                            {new Date(
                              conversation.timestamp
                            ).toLocaleDateString()}
                          </span>
                        </div>
                        <p className={`text-xs truncate mt-0.5 font-inter ${isSelected ? 'text-[#68dba9]' : 'text-on-surface-variant'}`}>
                          {conversation.lastMessage}
                        </p>
                      </div>
                      {conversation.unread && (
                        <div className="w-2.5 h-2.5 bg-[#68dba9] rounded-full shadow-lg shadow-[#68dba9]/30 ml-2.5 shrink-0"></div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </ScrollArea>
        </div>
      </div>

      {/* Chat Window */}
      <div className={`lg:col-span-2 ${selectedUserId ? "flex" : "hidden lg:flex"} flex-col glass-card rounded-2xl border border-outline-variant/20 bg-surface-container-low/40 h-[550px] lg:h-[600px] w-full overflow-hidden`}>
        <div className="border-b border-outline-variant/15 p-4 flex items-center justify-between shrink-0 h-[69px]">
          {selectedConversation ? (
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center min-w-0">
                <Button 
                   variant="outline" 
                   size="sm" 
                   className="lg:hidden mr-3 h-9 px-3 border-outline-variant/20 hover:border-[#68dba9]/30 hover:bg-[#68dba9]/10 text-white rounded-xl text-xs font-bold shrink-0"
                   onClick={() => setSelectedUserId(null)}
                >
                  ← Inbox
                </Button>
                <Avatar className="h-8 w-8 mr-3 border border-outline-variant/20 shrink-0">
                  <AvatarFallback className="bg-surface-container-high text-white font-bold text-xs">
                    {selectedConversation.name
                      .split(" ")
                      .map((n: string) => n[0])
                      .join("")
                      .toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <h2 className="font-outfit font-bold text-base text-white truncate">
                  {selectedConversation.name
                    .split(" ")
                    .map((n: string) => n.charAt(0).toUpperCase() + n.slice(1))
                    .join(" ")}
                </h2>
              </div>
            </div>
          ) : (
            <h2 className="font-outfit font-bold text-base text-white">Select a conversation</h2>
          )}
        </div>

        {selectedConversation ? (
          <div className="flex-1 flex flex-col min-h-0 bg-surface-container-lowest/10">
            {/* Messages Area */}
            <ScrollArea className="flex-1 p-5">
              <div className="space-y-4 pb-2">
                {conversationMessages.map((message: any) => {
                  const isMe = message.senderId === user?.id;
                  return (
                    <div
                      key={message.id}
                      className={`flex ${
                        isMe ? "justify-end" : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                          isMe
                            ? "bg-gradient-to-r from-[#006d37] to-[#25a475] text-white rounded-tr-none shadow-md"
                            : "bg-surface-container-high/60 border border-outline-variant/15 text-on-surface rounded-tl-none"
                        }`}
                      >
                        <p className="font-inter whitespace-pre-wrap">{message.message}</p>
                        <p
                          className={`text-[9px] mt-1.5 font-mono text-right ${
                            isMe ? "text-white/70" : "text-on-surface-variant/70"
                          }`}
                        >
                          {new Date(message.timestamp).toLocaleString(undefined, {
                            hour: '2-digit',
                            minute: '2-digit',
                            hour12: true,
                          })}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>

            {/* Message Input */}
            <div className="border-t border-outline-variant/15 p-4 bg-surface-container-low/20 shrink-0">
              <div className="flex items-center gap-2">
                <Input
                  placeholder="Type your message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) =>
                    e.key === "Enter" && !isLoading && handleSendMessage()
                  }
                  className="flex-1 bg-surface-container-low border border-outline-variant/30 text-on-surface rounded-xl focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-sm h-11 px-4"
                  disabled={isLoading}
                />
                <button
                  onClick={handleSendMessage}
                  disabled={isLoading || !newMessage.trim()}
                  className="h-11 w-11 rounded-xl bg-gradient-to-r from-[#68dba9] to-[#7dffa2] text-[#003825] flex items-center justify-center hover:opacity-95 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-[#68dba9]/10 shrink-0"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-on-surface-variant font-inter">
            <MessageSquare className="h-16 w-16 mb-4 opacity-20 text-on-surface-variant" />
            <p className="text-sm">Choose a thread from the list to start messaging.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MessagesPanel;
