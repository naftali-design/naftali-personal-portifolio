"use client"

import { motion } from "framer-motion"
import { BookOpen, Lightbulb, FlaskConical, Target } from "lucide-react"
import { portfolioKnowledge } from "@/lib/ai/knowledge"

const research = portfolioKnowledge.research

export default function Research() {
  return (
    <section id="research" className="py-32 bg-white dark:bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-primary font-semibold mb-4">
            Academic Research
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-950 dark:text-white mb-6">
            <span className="gradient-text">Research</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="max-w-5xl mx-auto"
        >
          <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white/80 p-8 lg:p-12 shadow-xl shadow-slate-900/5 backdrop-blur-xl dark:border-slate-700/60 dark:bg-slate-900/60 dark:shadow-slate-950/10">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-accent" />

            <div className="flex items-start gap-4 mb-8">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <BookOpen className="h-7 w-7" />
              </div>
              <div>
                <h3 className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white leading-tight">
                  &ldquo;{research.title}&rdquo;
                </h3>
              </div>
            </div>

            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-8">
              {research.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-10">
              {research.topics.map((topic) => (
                <span
                  key={topic}
                  className="px-4 py-2 text-sm font-medium rounded-full bg-primary/10 text-primary dark:bg-primary/15 dark:text-primary-soft"
                >
                  {topic}
                </span>
              ))}
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-3 mb-3">
                  <Target className="h-5 w-5 text-primary" />
                  <h4 className="font-semibold text-slate-900 dark:text-white">
                    Research Focus
                  </h4>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {research.focus}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-3 mb-3">
                  <FlaskConical className="h-5 w-5 text-primary" />
                  <h4 className="font-semibold text-slate-900 dark:text-white">
                    Methodology
                  </h4>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {research.methodology}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-3 mb-3">
                  <Lightbulb className="h-5 w-5 text-primary" />
                  <h4 className="font-semibold text-slate-900 dark:text-white">
                    Impact
                  </h4>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Addressing data privacy, accessibility, and scalability in Kenyan healthcare through cloud-based solutions.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
