export interface QAEntry {
  id: string
  category: string
  keywords: string[]
  questions: string[]
  answer: string | (() => string)
  projectId?: string | number
}

export interface ConversationMessage {
  role: "user" | "assistant"
  content: string
}

export interface ConversationContext {
  recentMessages: ConversationMessage[]
  lastTopic?: string
  lastProjectId?: string | number
}

export interface EngineResult {
  answer: string
  confidence: number
  matchedCategory?: string
  matchedKeywords: string[]
  context: ConversationContext
}

export interface PortfolioAssistantEngine {
  answerQuestion(question: string, context?: ConversationContext): EngineResult
}
