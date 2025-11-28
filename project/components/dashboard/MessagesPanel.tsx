"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
  const { messages, sendMessage } = useApp();
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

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
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <MessageSquare className="mr-2 h-5 w-5" />
            Recent Messages
          </CardTitle>
        </CardHeader>
        <CardContent>
          {conversations.length === 0 ? (
            <div className="text-center py-4 text-gray-500 text-sm">
              No messages yet
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {conversations.slice(0, 3).map((conversation) => (
                  <div
                    key={conversation.userId}
                    className="flex items-center p-3 border rounded-lg hover:bg-gray-50 cursor-pointer"
                    onClick={() => setSelectedUserId(conversation.userId)}
                  >
                    <Avatar className="h-10 w-10 mr-3">
                      <AvatarFallback>
                        {conversation.name
                          .split(" ")
                          .map((n: string) => n[0])
                          .join("")
                          .toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="font-medium text-sm">
                          {conversation.name}
                        </p>
                        <span className="text-xs text-gray-500">
                          {new Date(
                            conversation.timestamp
                          ).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 truncate">
                        {conversation.lastMessage}
                      </p>
                    </div>
                    {conversation.unread && (
                      <div className="w-2 h-2 bg-green-600 rounded-full ml-2"></div>
                    )}
                  </div>
                ))}
              </div>
              <Button
                variant="outline"
                className="w-full mt-4"
                onClick={() => {
                  /* Navigate to full view */
                }}
              >
                View All Messages
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid lg:grid-cols-3 gap-6 h-[600px]">
      {/* Conversations List */}
      <Card>
        <CardHeader>
          <CardTitle>Messages</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <ScrollArea className="h-[500px]">
            {conversations.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <MessageSquare className="mx-auto h-12 w-12 mb-2 opacity-50" />
                <p>No messages yet</p>
              </div>
            ) : (
              conversations.map((conversation) => (
                <div
                  key={conversation.userId}
                  className={`p-4 border-b cursor-pointer hover:bg-gray-50 ${
                    selectedUserId === conversation.userId
                      ? "bg-blue-50 border-l-4 border-l-blue-500"
                      : ""
                  }`}
                  onClick={() => setSelectedUserId(conversation.userId)}
                >
                  <div className="flex items-center">
                    <Avatar className="h-10 w-10 mr-3">
                      <AvatarFallback>
                        {conversation.name
                          .split(" ")
                          .map((n: string) => n[0])
                          .join("")
                          .toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="font-medium text-sm">
                          {conversation.name}
                        </p>
                        <span className="text-xs text-gray-500">
                          {new Date(
                            conversation.timestamp
                          ).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 truncate">
                        {conversation.lastMessage}
                      </p>
                    </div>
                    {conversation.unread && (
                      <div className="w-2 h-2 bg-green-600 rounded-full ml-2"></div>
                    )}
                  </div>
                </div>
              ))
            )}
          </ScrollArea>
        </CardContent>
      </Card>

      {/* Chat Window */}
      <Card className="lg:col-span-2">
        <CardHeader className="border-b">
          {selectedConversation ? (
            <div className="flex items-center">
              <Avatar className="h-8 w-8 mr-3">
                <AvatarFallback>
                  {selectedConversation.name
                    .split(" ")
                    .map((n: string) => n[0])
                    .join("")
                    .toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-lg">
                  {selectedConversation.name}
                </CardTitle>
              </div>
            </div>
          ) : (
            <CardTitle className="text-lg">Select a conversation</CardTitle>
          )}
        </CardHeader>

        {selectedConversation && (
          <CardContent className="p-0 flex flex-col h-[500px]">
            {/* Messages */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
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
                        className={`max-w-[70%] px-3 py-2 rounded-lg text-sm ${
                          isMe
                            ? "bg-green-600 text-white"
                            : "bg-gray-100 text-gray-900"
                        }`}
                      >
                        <p>{message.message}</p>
                        <p
                          className={`text-xs mt-1 ${
                            isMe ? "text-green-100" : "text-gray-500"
                          }`}
                        >
                          {new Date(message.timestamp).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>

            {/* Message Input */}
            <div className="border-t p-4">
              <div className="flex space-x-2">
                <Input
                  placeholder="Type your message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) =>
                    e.key === "Enter" && !isLoading && handleSendMessage()
                  }
                  className="flex-1"
                  disabled={isLoading}
                />
                <Button
                  onClick={handleSendMessage}
                  size="sm"
                  className="bg-green-600 hover:bg-green-700"
                  disabled={isLoading || !newMessage.trim()}
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  );
};

export default MessagesPanel;
