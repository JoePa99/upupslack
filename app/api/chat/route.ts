import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { aiService } from "@/lib/ai"

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      )
    }

    const { message, channelId, agentId, organizationId } = await request.json()

    if (!message || !organizationId) {
      return NextResponse.json(
        { message: "Message and organization ID are required" },
        { status: 400 }
      )
    }

    // Get user's organization membership
    const membership = await prisma.organizationMember.findFirst({
      where: {
        userId: session.user.id,
        organizationId,
      },
    })

    if (!membership) {
      return NextResponse.json(
        { message: "Access denied" },
        { status: 403 }
      )
    }

    // Save the user message
    const userMessage = await prisma.message.create({
      data: {
        content: message,
        type: "TEXT",
        organizationId,
        channelId: channelId || null,
        userId: session.user.id,
      },
    })

    let aiResponse = ""

    // If an agent is specified, generate AI response
    if (agentId) {
      const agent = await prisma.agent.findFirst({
        where: {
          id: agentId,
          organizationId,
          isActive: true,
        },
      })

      if (agent) {
        // Get recent context from the channel
        const recentMessages = await prisma.message.findMany({
          where: {
            channelId: channelId || null,
            organizationId,
          },
          orderBy: {
            createdAt: "desc",
          },
          take: 10,
        })

        const context = {
          channelId,
          recentMessages: recentMessages.reverse().map(msg => ({
            content: msg.content,
            sender: msg.userId ? "user" : "agent",
            timestamp: msg.createdAt,
          })),
          agent: {
            name: agent.name,
            type: agent.type,
          },
        }

        aiResponse = await aiService.generateResponse(
          agent.name,
          message,
          context
        )

        // Save the AI response
        await prisma.message.create({
          data: {
            content: aiResponse,
            type: "TEXT",
            organizationId,
            channelId: channelId || null,
            agentId: agent.id,
            metadata: {
              agentName: agent.name,
              agentType: agent.type,
            },
          },
        })
      }
    }

    return NextResponse.json({
      success: true,
      userMessage,
      aiResponse: aiResponse || null,
    })
  } catch (error) {
    console.error("Chat API error:", error)
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      )
    }

    const { searchParams } = new URL(request.url)
    const channelId = searchParams.get("channelId")
    const organizationId = searchParams.get("organizationId")
    const limit = parseInt(searchParams.get("limit") || "50")

    if (!organizationId) {
      return NextResponse.json(
        { message: "Organization ID is required" },
        { status: 400 }
      )
    }

    // Get user's organization membership
    const membership = await prisma.organizationMember.findFirst({
      where: {
        userId: session.user.id,
        organizationId,
      },
    })

    if (!membership) {
      return NextResponse.json(
        { message: "Access denied" },
        { status: 403 }
      )
    }

    // Get messages
    const messages = await prisma.message.findMany({
      where: {
        organizationId,
        channelId: channelId || null,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        agent: {
          select: {
            id: true,
            name: true,
            type: true,
          },
        },
      },
      orderBy: {
        createdAt: "asc",
      },
      take: limit,
    })

    return NextResponse.json({
      success: true,
      messages,
    })
  } catch (error) {
    console.error("Get messages error:", error)
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    )
  }
} 