"use client"

import { motion } from "framer-motion"
import {
  GraduationCap,
  Cpu,
  Briefcase,
  Code,
  Shield,
  TrendingUp,
  ArrowDown,
} from "lucide-react"
import { portfolioKnowledge } from "@/lib/ai/knowledge"

const journey = portfolioKnowledge.journey

const iconMap: Record<string, React.ReactNode> = {
  GraduationCap: <GraduationCap className="w-8 h-8" />,
  Cpu: <Cpu className="w-8 h-8" />,
  Briefcase: <Briefcase className="w-8 h-8" />,
  Code: <Code className="w-8 h-8" />,
  Shield: <Shield className="w-8 h-8" />,
  TrendingUp: <TrendingUp className="w-8 h-8" />,
}

export default function Journey() {
  return (
    <section id="journey" className="py-32 bg-slate-50/50 dark:bg-slate-900/30 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-primary font-semibold mb-4">
            My Path
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-950 dark:text-white mb-6">
            The <span className="gradient-text">Journey</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-300">
            From education to professional growth — a continuous evolution in technology.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/40 via-secondary/30 to-transparent md:-translate-x-px" />

          <div className="space-y-12 md:space-y-16">
            {journey.map((step, index) => (
              <motion.div
                key={step.phase}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-6 md:gap-12 items-center ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white shadow-lg shadow-primary/30 border-4 border-white dark:border-slate-950">
                    {iconMap[step.icon] || <Code className="w-5 h-5" />}
                  </div>
                </div>

                <div className="ml-20 md:ml-0 md:w-5/12">
                  <motion.div
                    whileHover={{ y: -3 }}
                    className="p-6 lg:p-8 rounded-3xl bg-white/80 border border-slate-200 shadow-xl shadow-slate-900/5 backdrop-blur-xl dark:border-slate-700/60 dark:bg-slate-900/60 dark:shadow-slate-950/10 hover:border-primary/20 dark:hover:border-primary/30 transition-all duration-300"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">
                        Phase {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                      {step.phase}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      {step.description}
                    </p>
                  </motion.div>
                </div>

                <div className="hidden md:block md:w-5/12" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
