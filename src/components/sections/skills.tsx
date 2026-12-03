"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { skills } from "@/data/skills"
import {
  Cloud,
  Shield,
  Network,
  Code,
  Database,
  Wrench,
  Layout,
} from "lucide-react"

const iconMap: Record<string, React.ReactNode> = {
  "Cybersecurity": <Shield className="w-6 h-6" />,
  "Networking and Cloud": <Cloud className="w-6 h-6" />,
  "Programming and Web": <Code className="w-6 h-6" />,
  "Databases and Tools": <Database className="w-6 h-6" />,
  "ICT Support and Systems Administration": <Wrench className="w-6 h-6" />,
  "Project and Field Coordination": <Layout className="w-6 h-6" />,
  "Data and Business Systems": <Database className="w-6 h-6" />,
}

const categoryDescriptions: Record<string, string> = {
  "Cybersecurity": "Security tools, frameworks, and best practices",
  "Networking and Cloud": "Cloud platforms, networking, and infrastructure",
  "Programming and Web": "Languages and frameworks for full-stack development",
  "Databases and Tools": "Data storage, management, and developer tools",
  "ICT Support and Systems Administration": "Helpdesk support and systems administration",
  "Project and Field Coordination": "Site supervision, budgeting, and field coordination",
  "Data and Business Systems": "Data analysis, reporting, and business intelligence",
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  const categories = Object.keys(skills)
  const filteredCategories = activeCategory
    ? categories.filter((c) => c === activeCategory)
    : categories

  return (
    <section id="skills" className="py-32 bg-white dark:bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-primary font-semibold mb-4">
            Technical Expertise
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-950 dark:text-white mb-6">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-300">
            A curated toolkit built through academic rigor, hands-on projects, and real-world deployments.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          <button
            type="button"
            onClick={() => setActiveCategory(null)}
            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
              activeCategory === null
                ? "bg-primary text-white shadow-lg shadow-primary/20"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            }`}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeCategory === category
                  ? "bg-primary text-white shadow-lg shadow-primary/20"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((category, index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              className="group rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-xl shadow-slate-900/5 backdrop-blur-xl dark:border-slate-700/60 dark:bg-slate-900/60 dark:shadow-slate-950/10 hover:border-primary/20 dark:hover:border-primary/30 transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  {iconMap[category as keyof typeof iconMap] || <Layout className="w-6 h-6" />}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {category}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {categoryDescriptions[category as keyof typeof categoryDescriptions] || ""}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {(skills as Record<string, string[]>)[category].map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-sm rounded-full bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
