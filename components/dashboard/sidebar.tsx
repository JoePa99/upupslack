"use client"

import { useState } from "react"
import { Plus, MessageCircle, Hash } from "lucide-react"
import { Button } from "@/components/ui/button"

const teamMembers = [
  { id: 1, name: "Marketing manager", unread: 0, active: true },
  { id: 2, name: "Customer service", unread: 12, active: false },
  { id: 3, name: "Sales development", unread: 0, active: false },
  { id: 4, name: "Bookkeeper", unread: 5, active: false },
  { id: 5, name: "Business analyst", unread: 0, active: false },
  { id: 6, name: "HR generalist", unread: 0, active: false },
  { id: 7, name: "Note taker", unread: 0, active: false },
]

const workChannels = [
  { id: 1, name: "general", unread: 5, active: false },
  { id: 2, name: "my-first-project", unread: 0, active: false },
  { id: 3, name: "fall-press-release", unread: 0, active: true },
]

export function DashboardSidebar() {
  const [activeTeamMember, setActiveTeamMember] = useState(1)
  const [activeChannel, setActiveChannel] = useState(3)

  return (
    <aside className="w-64 bg-gray-50 border-r border-gray-200 flex flex-col">
      {/* MY TEAM Section */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            MY TEAM
          </h3>
          <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="space-y-1">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className={`team-item ${member.active ? 'active' : ''}`}
              onClick={() => setActiveTeamMember(member.id)}
            >
              <MessageCircle className="h-4 w-4 mr-2" />
              <span className="flex-1">{member.name}</span>
              {member.unread > 0 && (
                <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                  {member.unread}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* WORK CHANNELS Section */}
      <div className="p-4 flex-1">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            WORK CHANNELS
          </h3>
          <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="space-y-1">
          {workChannels.map((channel) => (
            <div
              key={channel.id}
              className={`channel-item ${channel.active ? 'active' : ''}`}
              onClick={() => setActiveChannel(channel.id)}
            >
              <Hash className="h-4 w-4 mr-2" />
              <span className="flex-1">#{channel.name}</span>
              {channel.unread > 0 && (
                <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                  {channel.unread}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </aside>
  )
} 