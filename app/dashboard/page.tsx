"use client"

import { useState } from "react"
import { Send, Paperclip, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const messages = [
  {
    id: 1,
    sender: "@business-analyst",
    content: "take a look at the latest set of notes from **Note Taker** about design discovery. Let me know what you think.",
    timestamp: "2:30 PM",
    type: "agent"
  },
  {
    id: 2,
    sender: "@marketing",
    content: "after business is done with his report do around",
    timestamp: "2:32 PM",
    type: "agent"
  },
  {
    id: 3,
    sender: "@business-analyst",
    content: "On it, I'll let you know in ~5 minutes.",
    timestamp: "2:35 PM",
    type: "agent"
  },
  {
    id: 4,
    sender: "system",
    content: "Reviewing - Notes - 7PM - AI Growth Partner [Design Discovery]",
    timestamp: "2:36 PM",
    type: "system",
    progress: 40,
    timeRemaining: "5 Min"
  },
  {
    id: 5,
    sender: "@marketing",
    content: "Sound good. I will watch the channel for updated report.",
    timestamp: "2:37 PM",
    type: "agent"
  }
]

export default function DashboardPage() {
  const [message, setMessage] = useState("")
  const [activeTab, setActiveTab] = useState("conversation")

  const handleSendMessage = () => {
    if (message.trim()) {
      // TODO: Send message logic
      console.log("Sending message:", message)
      setMessage("")
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-xl font-semibold text-gray-900">#fall-press-release</h1>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <span>DOCS & DETAILS</span>
              <button className="text-gray-400 hover:text-gray-600">
                <span className="sr-only">Close</span>
                ×
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-8 mt-4">
          <button
            className={`text-sm font-medium pb-2 border-b-2 transition-colors ${
              activeTab === "conversation"
                ? "border-slack-primary text-slack-primary"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
            onClick={() => setActiveTab("conversation")}
          >
            Conversation History
          </button>
          <button
            className={`text-sm font-medium pb-2 border-b-2 transition-colors ${
              activeTab === "tasks"
                ? "border-slack-primary text-slack-primary"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
            onClick={() => setActiveTab("tasks")}
          >
            Tasks
          </button>
          <button
            className={`text-sm font-medium pb-2 border-b-2 transition-colors ${
              activeTab === "documents"
                ? "border-slack-primary text-slack-primary"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
            onClick={() => setActiveTab("documents")}
          >
            Documents
          </button>
          <button
            className={`text-sm font-medium pb-2 border-b-2 transition-colors ${
              activeTab === "about"
                ? "border-slack-primary text-slack-primary"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
            onClick={() => setActiveTab("about")}
          >
            About
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className="message-bubble fade-in">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
                {msg.sender.charAt(1).toUpperCase()}
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="text-sm font-medium text-gray-900">{msg.sender}</span>
                  <span className="text-xs text-gray-500">{msg.timestamp}</span>
                </div>
                <div className="text-sm text-gray-700">
                  {msg.content}
                </div>
                {msg.type === "system" && msg.progress && (
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                      <span>{msg.progress}% Completed</span>
                      <span>{msg.timeRemaining}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-slack-accent h-2 rounded-full transition-all duration-300"
                        style={{ width: `${msg.progress}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Message Input */}
      <div className="bg-white border-t border-gray-200 p-4">
        <div className="flex items-end space-x-3">
          <div className="flex-1">
            <Input
              placeholder="Message #fall-press-release"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              className="min-h-[40px] resize-none"
            />
            <div className="flex items-center justify-between mt-2">
              <div className="flex items-center space-x-2 text-xs text-gray-500">
                <span>Quick Actions</span>
                <Menu className="h-3 w-3" />
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" className="h-10 w-10 p-0">
              <Paperclip className="h-4 w-4" />
            </Button>
            <Button 
              variant="slack" 
              size="sm" 
              className="h-10 w-10 p-0"
              onClick={handleSendMessage}
              disabled={!message.trim()}
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
} 