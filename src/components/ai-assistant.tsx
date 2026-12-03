"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  MessageCircle,
  X,
  Send,
  Sparkles,
  User,
  Bot,
  RefreshCw,
  Loader2,
  Minimize2,
} from "lucide-react"
import type { ConversationContext } from "@/lib/ai/types"

const SUGGESTED_QUESTIONS = [
  "Who is Naftali?",
  "What are his main skills?",
  "Tell me about his projects.",
  "What did he do at ICT Authority?",
  "How can I contact him?",
  "What is his research about?",
]

const FOLLOW_UP_QUESTIONS: Record<string, string[]> = {
  about: ["What are his main skills?", "Tell me about his projects.", "How can I contact him?"],
  skills: ["Tell me about his projects.", "What certifications does he have?", "How can I contact him?"],
  programming: ["Tell me about his projects.", "What other technologies does he use?", "What certifications does he have?"],
  projects: ["Tell me about the voting system.", "What is Joy Agro Consults?", "How can I contact him?"],
  experience: ["What did he do at ICT Authority?", "Tell me about his projects.", "What certifications does he have?"],
  education: ["What certifications does he have?", "Tell me about his experience.", "What are his main skills?"],
  certifications: ["Tell me about his experience.", "What are his main skills?", "How can I contact him?"],
  contact: ["Tell me about his projects.", "What are his main skills?"],
  github: ["Tell me about his projects.", "What certifications does he have?"],
  interests: ["Tell me about his experience.", "What are his main skills?"],
  cybersecurity: ["Tell me about his projects.", "What certifications does he have?"],
  cloud: ["Tell me about his projects.", "What programming languages does he know?"],
  tools: ["Tell me about his projects.", "What programming languages does he know?"],
}

type Message = {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
  error?: boolean
}

const WELCOME_MESSAGE =
  "Hi! I am Naftali AI. Ask me anything about skills, experience, projects, or background."

const initialMessages: Message[] = [
  { id: "welcome", role: "assistant", content: WELCOME_MESSAGE, timestamp: new Date() },
]

function renderAssistantContent(content: string) {
  const blocks = content.split("\n\n").filter(Boolean)
  return (
    <>
      {blocks.map((block, index) => {
        const lines = block.split("\n").map((line) => line.trim()).filter(Boolean)
        const isList = lines.length > 0 && lines.every((line) => line.startsWith("- ") || line.startsWith("• "))
        if (isList) {
          return (
            <ul key={index} className="list-disc list-inside space-y-1 text-sm text-slate-200 leading-relaxed">
              {lines.map((line, lineIndex) => (
                <li key={lineIndex}>{line.replace(/^[•-]\s*/, "")}</li>
              ))}
            </ul>
          )
        }
        return <p key={index} className="text-sm text-slate-200 leading-relaxed">{block}</p>
      })}
    </>
  )
}

export default function AIChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [hasOpened, setHasOpened] = useState(false)
  const [retryId, setRetryId] = useState<string | null>(null)
  const [context, setContext] = useState<ConversationContext | undefined>(undefined)
  const [followUps, setFollowUps] = useState<string[]>([])
  const [userScrolled, setUserScrolled] = useState(false)

  const conversationRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const messagesRef = useRef<Message[]>(messages)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesRef.current = messages
  }, [messages])

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!hasOpened) {
        setOpen(true)
        setHasOpened(true)
      }
    }, 4500)

    return () => window.clearTimeout(timer)
  }, [hasOpened])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [open])

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [open])

  const handleScroll = useCallback(() => {
    const element = conversationRef.current
    if (!element) return
    const nearBottom = element.scrollHeight - element.scrollTop - element.clientHeight < 80
    setUserScrolled(!nearBottom)
  }, [])

  const scrollToBottom = useCallback(() => {
    if (userScrolled) return
    const element = conversationRef.current
    if (!element) return
    element.scrollTo({ top: element.scrollHeight, behavior: "smooth" })
  }, [userScrolled])

  useEffect(() => {
    if (!userScrolled) scrollToBottom()
  }, [messages, loading, userScrolled, scrollToBottom])

  const sendMessage = useCallback(
    async (text: string) => {
      if (!text.trim() || loading) return

      setFollowUps([])

      const userMessage: Message = {
        id: Date.now().toString(),
        role: "user",
        content: text.trim(),
        timestamp: new Date(),
      }

      const updatedMessages = [...messagesRef.current, userMessage]
      setMessages(updatedMessages)
      setInput("")
      setLoading(true)
      setRetryId(null)

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: updatedMessages.map((m) => ({
              role: m.role,
              content: m.content,
            })),
            context,
          }),
        })

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.error || "Failed to get response")
        }

        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: data.reply,
          timestamp: new Date(),
        }

        setMessages((prev) => [...prev, assistantMessage])
        setContext(data.context)

        const topic = data.context?.lastTopic
        const suggested = topic ? (FOLLOW_UP_QUESTIONS[topic] ?? []) : []
        setFollowUps(
          suggested.filter((question) => question.toLowerCase() !== text.trim().toLowerCase()),
        )
      } catch (error) {
        const errorMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content:
            error instanceof Error
              ? error.message
              : "Something went wrong. Please try again.",
          timestamp: new Date(),
          error: true,
        }
        setMessages((prev) => [...prev, errorMessage])
        setRetryId(errorMessage.id)
      } finally {
        setLoading(false)
      }
    },
    [loading, context]
  )

  const retryLast = useCallback(() => {
    const lastUserMessage = [...messagesRef.current].reverse().find((m) => m.role === "user")
    if (lastUserMessage) {
      setMessages((prev) => prev.filter((m) => m.id !== retryId))
      setTimeout(() => sendMessage(lastUserMessage.content), 50)
    }
  }, [retryId, sendMessage])

  const resetChat = () => {
    setMessages(initialMessages)
    setFollowUps([])
    setContext(undefined)
    setRetryId(null)
    setInput("")
  }

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault()
      sendMessage(input)
    }
  }

  const handleFollowUp = (question: string) => {
    setFollowUps([])
    sendMessage(question)
  }

  const isWelcome = messages.length === 1 && messages[0].id === "welcome"
  const lastAssistant = messages[messages.length - 1]
  const showFollowUps =
    followUps.length > 0 &&
    !!lastAssistant &&
    lastAssistant.role === "assistant" &&
    !lastAssistant.error &&
    lastAssistant.id !== "welcome"

  return (
    <div className="fixed left-0 right-0 bottom-2 z-50 flex flex-col md:flex-row md:items-end md:justify-end md:bottom-6 md:right-6 md:left-auto gap-3">
      {open && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          type="button"
          onClick={() => setOpen(false)}
          className="hidden md:shrink-0 md:inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-xl transition hover:bg-white/20"
          aria-label="Minimize chat"
        >
          <Minimize2 className="h-4 w-4" />
        </motion.button>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="shrink-0 w-full max-w-[calc(100vw-16px)] md:w-[400px] min-h-[520px] h-[600px] md:max-h-[80vh] max-h-[85vh] flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-950/95 shadow-2xl shadow-slate-950/40 backdrop-blur-xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 shrink-0">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary">
                  <Sparkles className="h-5 w-5 text-white" />
                </div>
                <div className="overflow-hidden">
                  <p className="text-sm font-semibold text-white">Naftali Portfolio AI</p>
                  <p className="text-xs text-slate-400">Portfolio Assistant</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={resetChat}
                  className="rounded-lg p-2 text-slate-400 transition hover:text-white hover:bg-white/10"
                  aria-label="New chat"
                  title="New chat"
                >
                  <RefreshCw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-lg p-2 text-slate-400 transition hover:text-white hover:bg-white/10"
                  aria-label="Close chat"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div
              ref={conversationRef}
              onScroll={handleScroll}
              className="flex-1 min-h-0 overflow-y-auto px-5 py-4 [overflow-wrap:anywhere]"
            >
              {isWelcome && (
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary">
                      <Sparkles className="h-4 w-4 text-white" />
                    </div>
                    <div className="rounded-2xl rounded-tl-sm bg-white/5 px-4 py-3 text-sm text-slate-300 [overflow-wrap:anywhere]">
                      {WELCOME_MESSAGE}
                    </div>
                  </div>
                  <div className="grid gap-2">
                    {SUGGESTED_QUESTIONS.map((question) => (
                      <button
                        key={question}
                        type="button"
                        onClick={() => sendMessage(question)}
                        className="shrink-0 text-left rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300 transition hover:border-primary/50 hover:bg-primary/5 hover:text-white [overflow-wrap:anywhere]"
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((message) => (
                <div key={message.id} className="mb-6 flex w-full flex-col">
                  <div
                    className={`flex w-full items-end gap-2 ${message.role === "user" ? "flex-row-reverse" : ""}`}
                  >
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                        message.role === "user"
                          ? "bg-slate-700 text-slate-200"
                          : "bg-gradient-to-br from-primary to-secondary text-white"
                      }`}
                    >
                      {message.role === "user" ? (
                        <User className="h-4 w-4" />
                      ) : (
                        <Bot className="h-4 w-4" />
                      )}
                    </div>
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed [overflow-wrap:anywhere] [word-break:normal] ${
                        message.role === "user"
                          ? "rounded-tr-sm bg-primary text-white ml-auto"
                          : message.error
                            ? "rounded-tl-sm bg-red-500/10 text-red-200 border border-red-500/20"
                            : "rounded-tl-sm bg-white/5 text-slate-200"
                      }`}
                    >
                      {message.role === "user" ? (
                        message.content
                      ) : (
                        renderAssistantContent(message.content)
                      )}
                      {message.error && retryId === message.id && (
                        <button
                          type="button"
                          onClick={retryLast}
                          className="mt-2 inline-flex items-center gap-1 text-xs text-red-300 underline hover:text-red-100"
                        >
                          <RefreshCw className="h-3 w-3" />
                          Retry
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {showFollowUps && (
                <div className="mt-4 flex flex-col gap-2 shrink-0">
                  {followUps.map((question) => (
                    <button
                      key={question}
                      type="button"
                      onClick={() => handleFollowUp(question)}
                      className="shrink-0 text-left rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-400 transition hover:border-primary/50 hover:bg-primary/5 hover:text-white [overflow-wrap:anywhere]"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              )}

              {loading && (
                <div className="mb-4 flex items-start gap-3 shrink-0">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary">
                    <Bot className="h-4 w-4 text-white" />
                  </div>
                  <div className="rounded-2xl rounded-tl-sm bg-white/5 px-4 py-3 [overflow-wrap:anywhere]">
                    <div className="flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin text-primary" />
                      <span className="text-sm text-slate-400">Thinking...</span>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            <div className="border-t border-white/10 px-5 py-3 shrink-0">
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type your question..."
                  disabled={loading}
                  aria-label="Your message"
                  autoComplete="off"
                  spellCheck={false}
                  className="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-primary/50 focus:ring-1 focus:ring-primary/30 disabled:opacity-60 [overflow-wrap:anywhere]"
                />
                <button
                  type="button"
                  onClick={() => sendMessage(input)}
                  disabled={!input.trim() || loading}
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-white transition hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed"
                  aria-label="Send message"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!open && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          type="button"
          onClick={() => setOpen(true)}
          className="md:shrink-0 inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-2xl shadow-primary/30 transition hover:scale-105"
          aria-label="Open AI assistant"
        >
          <MessageCircle className="h-6 w-6" />
        </motion.button>
      )}
    </div>
  )
}
