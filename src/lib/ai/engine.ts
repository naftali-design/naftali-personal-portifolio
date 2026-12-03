import { qaDatabase, unknownAnswer, greetingAnswer, projectTechnologies, projectDetail } from "./qa-database"
import type {
  ConversationContext,
  EngineResult,
  PortfolioAssistantEngine as AssistantEngineInterface,
  QAEntry,
} from "./types"
import { projects } from "@/data/projects"
import { experience as experienceData } from "@/data/experience"

function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
}

function tokenize(text: string): string[] {
  return normalize(text).split(" ").filter(Boolean)
}

function isGreeting(tokens: string[]): boolean {
  if (tokens.length === 0 || tokens.length > 4) return false
  const tokenSet = new Set(tokens)
  if (["hi", "hello", "hey"].some((g) => tokenSet.has(g))) return true
  const joined = tokens.join(" ")
  return ["good morning", "good afternoon", "good evening", "greetings"].includes(joined)
}

const ORDINALS: Record<string, number> = {
  first: 1, second: 2, third: 3, fourth: 4,
  "1st": 1, "2nd": 2, "3rd": 3, "4th": 4,
}

function detectOrdinal(text: string): number | null {
  for (const [word, value] of Object.entries(ORDINALS)) {
    if (text.includes(word)) return value
  }
  return null
}

const FOLLOW_UP_WORDS = [
  "first", "second", "third", "fourth", "1st", "2nd", "3rd", "4th",
  "more", "detail", "details", "technolog", "technology", "stack", "framework",
  "link", "github", "live demo", "demo", "that", "this one", "that one",
  "them", "one", "it",
]

function isFollowUp(text: string): boolean {
  return FOLLOW_UP_WORDS.some((w) => text.includes(w))
}

function resolveAnswer(entry: QAEntry): string {
  if (typeof entry.answer === "function") return entry.answer()
  return entry.answer
}

const STOP_WORDS = new Set([
  "what", "where", "when", "why", "how", "is", "am", "was", "were", "do", "does", "did",
  "can", "could", "would", "should", "will", "the", "a", "an", "in", "on", "at", "to",
  "for", "of", "and", "or", "but", "i", "me", "my", "myself", "be", "been", "being",
  "have", "has", "had", "having", "not", "he", "she", "it", "they", "them", "their",
  "him", "her", "his", "hers", "its", "we", "us", "our", "ours",
])

function contentTokens(text: string): string[] {
  return tokenize(text).filter((t) => !STOP_WORDS.has(t))
}

function scoreEntry(entry: QAEntry, tokens: string[], normQuestion: string) {
  let score = 0
  const matchedKeywords: string[] = []
  const tokenSet = new Set(tokens)

  for (const keyword of entry.keywords) {
    const k = normalize(keyword)
    if (!k) continue
    const kTokens = k.split(" ")
    let hit = false
    if (kTokens.length > 1) {
      // Multi-word phrase keyword: substring match
      if (normQuestion.includes(k)) {
        score += 15
        hit = true
      }
    } else if (tokenSet.has(k)) {
      // Single word: whole-word match only (avoids "you" matching "your")
      score += 6
      hit = true
    }
    if (hit && !matchedKeywords.includes(keyword)) matchedKeywords.push(keyword)
  }

  // Phrase match: best-matching example question dominates the score.
  // Stop words are removed from both sides so common words (what/does/he/have)
  // cannot create false cross-category matches. Ratio is measured against the
  // user's meaningful words, so an example that covers them scores highly.
  const content = contentTokens(normQuestion)
  const qSet = new Set(content)
  let bestPhraseRatio = 0
  if (content.length > 0) {
    for (const question of entry.questions) {
      const qTokens = contentTokens(question)
      if (qTokens.length === 0) continue
      const overlap = qTokens.filter((t) => qSet.has(t)).length
      const ratio = overlap / content.length
      if (ratio > bestPhraseRatio) bestPhraseRatio = ratio
    }
  }
  score += Math.round(bestPhraseRatio * 50)

  return { score, matchedKeywords }
}

function findProject(id: string | number) {
  return projects.find((p) => p.id === Number(id) || p.id === id)
}

function formatExperienceRole(e: (typeof experienceData)[number]): string {
  const responsibilities = e.responsibilities.map((r) => `• ${r}`).join("\n")
  return `${e.title} at ${e.company} (${e.period}). ${e.summary}\n\n${responsibilities}`
}

const EXPERIENCE_ROLE_PATTERNS: Array<[RegExp, number]> = [
  [/master trainer|kenya coffee|agronomy/, 1],
  [/ict authority|attach/, 2],
  [/akvo|coffee|othaya|enumerator/, 3],
  [/gidkar|contractor|construction|foreman/, 4],
]

function experienceRoleAnswer(normQuestion: string): string | null {
  for (const [pattern, id] of EXPERIENCE_ROLE_PATTERNS) {
    if (pattern.test(normQuestion)) {
      const e = experienceData.find((x) => x.id === id)
      if (e) return formatExperienceRole(e)
    }
  }
  return null
}

export class PortfolioAssistantEngine implements AssistantEngineInterface {
  private database: QAEntry[]

  constructor(database: QAEntry[] = qaDatabase) {
    this.database = database
  }

  answerQuestion(question: string, context?: ConversationContext): EngineResult {
    const ctx: ConversationContext = {
      recentMessages: context?.recentMessages ?? [],
      lastTopic: context?.lastTopic,
      lastProjectId: context?.lastProjectId,
    }

    const tokens = tokenize(question)
    const normQuestion = normalize(question)

    // Greeting
    if (isGreeting(tokens)) {
      return {
        answer: greetingAnswer,
        confidence: 1,
        matchedCategory: "greeting",
        matchedKeywords: [],
        context: { ...ctx, lastTopic: undefined, lastProjectId: undefined },
      }
    }

    // Follow-up on a previously discussed project
    if (ctx.lastTopic === "projects" && isFollowUp(normQuestion)) {
      const ordinal = detectOrdinal(normQuestion)
      const targetId = ordinal ?? ctx.lastProjectId ?? null
      if (targetId !== null) {
        const p = findProject(targetId)
        if (p) {
          const entry = this.database.find((e) => e.projectId === p.id)
          const isTech = /technolog|stack|framework|language/.test(normQuestion)
          const answer = isTech ? projectTechnologies(p) : (entry ? resolveAnswer(entry) : projectDetail(p))
          return {
            answer,
            confidence: 1,
            matchedCategory: "projects",
            matchedKeywords: ["follow-up"],
            context: { ...ctx, lastTopic: "projects", lastProjectId: p.id },
          }
        }
      }
    }

    // Score all entries
    let best: { entry: QAEntry; score: number; matchedKeywords: string[] } | null = null
    for (const entry of this.database) {
      const result = scoreEntry(entry, tokens, normQuestion)
      if (result.score > (best?.score ?? -1)) {
        best = { entry, score: result.score, matchedKeywords: result.matchedKeywords }
      }
    }

    const THRESHOLD = 30
    if (best && best.score >= THRESHOLD) {
      // When the visitor asks about one specific role, return only that role
      // instead of the entire experience section.
      if (best.entry.category === "experience") {
        const roleAnswer = experienceRoleAnswer(normQuestion)
        if (roleAnswer) {
          return {
            answer: roleAnswer,
            confidence: 1,
            matchedCategory: "experience",
            matchedKeywords: best.matchedKeywords,
            context: { ...ctx, lastTopic: "experience", lastProjectId: undefined },
          }
        }
      }

      const nextCtx: ConversationContext = {
        ...ctx,
        lastTopic: best.entry.category,
        lastProjectId: best.entry.projectId ?? undefined,
      }
      return {
        answer: resolveAnswer(best.entry),
        confidence: Math.min(best.score / 100, 1),
        matchedCategory: best.entry.category,
        matchedKeywords: best.matchedKeywords,
        context: nextCtx,
      }
    }

    return {
      answer: unknownAnswer,
      confidence: 0,
      matchedCategory: undefined,
      matchedKeywords: [],
      context: { ...ctx, lastTopic: undefined, lastProjectId: undefined },
    }
  }
}
