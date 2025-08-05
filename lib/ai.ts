import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export interface AgentConfig {
  name: string
  role: string
  capabilities: string[]
  knowledgeBase?: any
}

export class AIService {
  private agentConfigs: Map<string, AgentConfig> = new Map()

  constructor() {
    this.initializeAgents()
  }

  private initializeAgents() {
    const agents: AgentConfig[] = [
      {
        name: "Marketing Manager",
        role: "Marketing Manager",
        capabilities: [
          "Generate blog posts, email content, social posts, and site copy",
          "Create visual ad assets and marketing graphics",
          "Design and copywrite ads for Facebook, Google, LinkedIn",
          "Perform SEO keyword research and content optimization",
          "Build and manage email drip campaigns",
          "Track ad and campaign performance"
        ]
      },
      {
        name: "Customer Service Representative",
        role: "Customer Service Representative",
        capabilities: [
          "24/7 inquiry handling via chat, email, and social",
          "Troubleshooting, returns, complaint handling",
          "Shipment tracking and billing inquiries",
          "FAQ and help content management",
          "Appointment coordination"
        ]
      },
      {
        name: "Business Analyst",
        role: "Business Analyst",
        capabilities: [
          "Track and report KPIs across departments",
          "Monitor competitors and market trends",
          "Analyze brand mentions and customer sentiment",
          "Generate insights and brainstorm growth strategies",
          "Create dashboards and executive summaries",
          "Identify customer behavior patterns"
        ]
      },
      {
        name: "Bookkeeper",
        role: "Bookkeeper",
        capabilities: [
          "Extract and categorize invoice data using OCR",
          "Categorize transactions and detect anomalies",
          "Manage accounts payable and receivable",
          "Generate financial reports and cash flow summaries",
          "Reconcile transactions"
        ]
      },
      {
        name: "HR Generalist",
        role: "HR Generalist",
        capabilities: [
          "Score and rank resumes",
          "Schedule interviews and manage logistics",
          "Communicate with candidates",
          "Automate onboarding steps and documentation",
          "Maintain employee records and compliance docs"
        ]
      },
      {
        name: "Sales Development Rep",
        role: "Sales Development Representative",
        capabilities: [
          "Score and prioritize leads",
          "Create and manage follow-up email sequences",
          "Maintain CRM pipeline and log activities",
          "Schedule demos and discovery calls",
          "Generate sales proposals and presentations"
        ]
      },
      {
        name: "Note Taker",
        role: "Note Taker",
        capabilities: [
          "Transcribe and summarize meetings",
          "Extract key action items and decisions",
          "Organize and categorize notes",
          "Create meeting agendas and follow-ups",
          "Maintain knowledge base documentation"
        ]
      }
    ]

    agents.forEach(agent => {
      this.agentConfigs.set(agent.name, agent)
    })
  }

  async generateResponse(agentName: string, message: string, context?: any): Promise<string> {
    const agent = this.agentConfigs.get(agentName)
    
    if (!agent) {
      throw new Error(`Agent ${agentName} not found`)
    }

    const systemPrompt = `You are ${agent.name}, a ${agent.role}. 

Your capabilities include:
${agent.capabilities.map(cap => `- ${cap}`).join('\n')}

You should respond in a helpful, professional manner that reflects your role. Keep responses concise but informative.

${context ? `Context: ${JSON.stringify(context)}` : ''}

Respond as if you are this agent speaking directly to the user.`

    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-4",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: message }
        ],
        max_tokens: 500,
        temperature: 0.7,
      })

      return completion.choices[0]?.message?.content || "I'm sorry, I couldn't generate a response at this time."
    } catch (error) {
      console.error('OpenAI API error:', error)
      return "I'm experiencing technical difficulties. Please try again later."
    }
  }

  async analyzeTask(task: string, agentName: string): Promise<{
    canHandle: boolean
    confidence: number
    estimatedTime: string
    approach: string
  }> {
    const agent = this.agentConfigs.get(agentName)
    
    if (!agent) {
      return {
        canHandle: false,
        confidence: 0,
        estimatedTime: "Unknown",
        approach: "Agent not found"
      }
    }

    const prompt = `Analyze if the ${agent.role} can handle this task: "${task}"

Agent capabilities:
${agent.capabilities.map(cap => `- ${cap}`).join('\n')}

Respond with a JSON object containing:
- canHandle: boolean
- confidence: number (0-100)
- estimatedTime: string (e.g., "5 minutes", "2 hours")
- approach: string describing how the agent would approach this task`

    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-4",
        messages: [
          { role: "system", content: "You are a task analysis assistant. Respond only with valid JSON." },
          { role: "user", content: prompt }
        ],
        max_tokens: 300,
        temperature: 0.3,
      })

      const response = completion.choices[0]?.message?.content
      if (response) {
        return JSON.parse(response)
      }
    } catch (error) {
      console.error('Task analysis error:', error)
    }

    return {
      canHandle: false,
      confidence: 0,
      estimatedTime: "Unknown",
      approach: "Analysis failed"
    }
  }

  getAvailableAgents(): string[] {
    return Array.from(this.agentConfigs.keys())
  }

  getAgentConfig(agentName: string): AgentConfig | undefined {
    return this.agentConfigs.get(agentName)
  }
}

export const aiService = new AIService() 