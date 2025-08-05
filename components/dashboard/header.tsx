"use client"

import { useSession } from "next-auth/react"
import { Search, Settings, Pin, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function DashboardHeader() {
  const { data: session } = useSession()

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-3">
      <div className="flex items-center justify-between">
        {/* Left side - Navigation */}
        <div className="flex items-center space-x-8">
          <nav className="flex items-center space-x-6">
            <a href="/dashboard" className="text-slack-primary font-semibold hover:text-slack-secondary">
              My Team
            </a>
            <a href="/documents" className="text-gray-600 hover:text-gray-900">
              My Documents
            </a>
            <a href="/content" className="text-gray-600 hover:text-gray-900">
              Content Studio
            </a>
          </nav>
          
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search Knowledge Base"
              className="pl-10 w-64 bg-gray-50 border-gray-200 focus:bg-white"
            />
          </div>
        </div>

        {/* Right side - User actions */}
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm">
            Admin
          </Button>
          <Button variant="ghost" size="sm" className="flex items-center space-x-1">
            <Pin className="h-4 w-4" />
            <span>Pinboard</span>
          </Button>
          <Button variant="ghost" size="sm">
            <Settings className="h-4 w-4" />
          </Button>
          {session?.user && (
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-slack-primary rounded-full flex items-center justify-center">
                <User className="h-4 w-4 text-white" />
              </div>
              <span className="text-sm font-medium text-gray-700">
                {session.user.name || session.user.email}
              </span>
            </div>
          )}
        </div>
      </div>
    </header>
  )
} 