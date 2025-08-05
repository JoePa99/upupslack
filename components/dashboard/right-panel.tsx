"use client"

import { useState } from "react"
import { MoreHorizontal, Crown } from "lucide-react"
import { Button } from "@/components/ui/button"

const teamMembers = [
  { id: 1, name: "Mike", handle: "@mike", role: "ADMIN", type: "human" },
  { id: 2, name: "Steve", handle: "@cto-steve", role: "", type: "human" },
]

const aiTeam = [
  { id: 1, name: "Marketing Manager", handle: "@marketing", status: "ACTIVE", type: "ai" },
  { id: 2, name: "Customer service representative", handle: "@cust-service", status: "OFF", type: "ai" },
  { id: 3, name: "Sales Development", handle: "@sales", status: "OFF", type: "ai" },
  { id: 4, name: "Bookkeeper", handle: "@bookkeeping", status: "OFF", type: "ai" },
  { id: 5, name: "Business Analyst", handle: "@business-analyst", status: "ACTIVE", type: "ai" },
  { id: 6, name: "HR Generalist", handle: "@hr", status: "OFF", type: "ai" },
  { id: 7, name: "Note Taker", handle: "@notes-now", status: "ACTIVE", type: "ai" },
]

const tabs = [
  { id: "history", label: "Channel History" },
  { id: "team", label: "Team Involved", active: true },
  { id: "tasks", label: "Tasks" },
  { id: "documents", label: "Documents" },
  { id: "settings", label: "Settings" },
]

export function DashboardRightPanel() {
  const [activeTab, setActiveTab] = useState("team")

  return (
    <aside className="w-80 bg-white border-l border-gray-200 flex flex-col">
      {/* Tabs */}
      <div className="border-b border-gray-200">
        <div className="flex">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`flex-1 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                tab.active
                  ? "border-slack-primary text-slack-primary"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-4 overflow-y-auto">
        {activeTab === "team" && (
          <div className="space-y-6">
            {/* Human Team */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-3">TEAM</h4>
              <div className="space-y-2">
                {teamMembers.map((member) => (
                  <div key={member.id} className="flex items-center justify-between p-2 rounded-md hover:bg-gray-50">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-slack-primary rounded-full flex items-center justify-center text-white text-sm font-medium">
                        {member.name.charAt(0)}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {member.name} {member.handle}
                        </div>
                        {member.role && (
                          <div className="text-xs text-gray-500">{member.role}</div>
                        )}
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Team */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-3">AI TEAM</h4>
              <div className="space-y-2">
                {aiTeam.map((agent) => (
                  <div key={agent.id} className="flex items-center justify-between p-2 rounded-md hover:bg-gray-50">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
                        {agent.name.charAt(0)}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {agent.name} {agent.handle}
                        </div>
                        <div className="flex items-center space-x-1">
                          <div className={`status-indicator ${agent.status === 'ACTIVE' ? 'status-active' : 'status-offline'}`}></div>
                          <span className="text-xs text-gray-500">{agent.status}</span>
                        </div>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "tasks" && (
          <div className="text-center text-gray-500 py-8">
            <p>Tasks will appear here</p>
          </div>
        )}

        {activeTab === "documents" && (
          <div className="text-center text-gray-500 py-8">
            <p>Documents will appear here</p>
          </div>
        )}

        {activeTab === "settings" && (
          <div className="text-center text-gray-500 py-8">
            <p>Settings will appear here</p>
          </div>
        )}
      </div>

      {/* Bottom Button */}
      <div className="p-4 border-t border-gray-200">
        <Button variant="slack" className="w-full">
          Invite Team Members
        </Button>
      </div>
    </aside>
  )
} 