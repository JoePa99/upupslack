import { NextRequest, NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import { prisma } from "@/lib/db"
import { generateSlug } from "@/lib/utils"

export async function POST(request: NextRequest) {
  try {
    const { name, email, password, companyName } = await request.json()

    // Validate input
    if (!name || !email || !password || !companyName) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      )
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    })

    if (existingUser) {
      return NextResponse.json(
        { message: "User already exists" },
        { status: 400 }
      )
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12)

    // Create organization
    const organization = await prisma.organization.create({
      data: {
        name: companyName,
        slug: generateSlug(companyName),
        description: "",
      },
    })

    // Create user
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: "CLIENT",
      },
    })

    // Add user to organization as owner
    await prisma.organizationMember.create({
      data: {
        organizationId: organization.id,
        userId: user.id,
        role: "OWNER",
      },
    })

    // Create default channels
    await prisma.channel.createMany({
      data: [
        {
          name: "general",
          description: "General discussion",
          organizationId: organization.id,
        },
        {
          name: "my-first-project",
          description: "Project discussion",
          organizationId: organization.id,
        },
        {
          name: "fall-press-release",
          description: "Press release project",
          organizationId: organization.id,
        },
      ],
    })

    // Create default AI agents
    const agentTypes = [
      "CUSTOMER_SERVICE",
      "MARKETING_MANAGER",
      "BOOKKEEPER",
      "BUSINESS_ANALYST",
      "HR_GENERALIST",
      "SALES_DEVELOPMENT",
      "NOTE_TAKER",
    ]

    const agentNames = [
      "Customer service representative",
      "Marketing Manager",
      "Bookkeeper",
      "Business Analyst",
      "HR Generalist",
      "Sales Development",
      "Note Taker",
    ]

    for (let i = 0; i < agentTypes.length; i++) {
      await prisma.agent.create({
        data: {
          name: agentNames[i],
          type: agentTypes[i] as any,
          description: `AI agent for ${agentNames[i].toLowerCase()} role`,
          organizationId: organization.id,
          isActive: i < 3, // First 3 agents are active by default
        },
      })
    }

    return NextResponse.json(
      { message: "User created successfully" },
      { status: 201 }
    )
  } catch (error) {
    console.error("Registration error:", error)
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    )
  }
} 