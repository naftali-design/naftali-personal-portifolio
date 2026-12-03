import { NextResponse } from "next/server"
import { qaDatabase } from "@/lib/ai/qa-database"
import { PortfolioAssistantEngine } from "@/lib/ai/engine"

const engine = new PortfolioAssistantEngine(qaDatabase)

export async function POST(request: Request) {
  try {
    const { messages, context } = await request.json()

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: "Messages array is required" }, { status: 400 })
    }

    const lastUserMessage = [...messages].reverse().find((m) => m.role === "user")
    if (!lastUserMessage || typeof lastUserMessage.content !== "string") {
      return NextResponse.json({ error: "No user message found" }, { status: 400 })
    }

    const conversationContext = {
      recentMessages: messages,
      ...(context || {}),
    }

    const result = engine.answerQuestion(lastUserMessage.content, conversationContext)

    return NextResponse.json({ reply: result.answer, context: result.context })
  } catch (error) {
    console.error("Chat API error:", error)
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 })
  }
}
