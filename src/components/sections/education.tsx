"use client"

import { motion } from "framer-motion"
import { GraduationCap, School, BookOpen } from "lucide-react"
import { education } from "@/data/education"

const iconMap = [GraduationCap, School, BookOpen]

export default function Education() {
  return (
    <section id="education" className="py-32 bg-white dark:bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-primary font-semibold mb-4">
            Academic Background
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-950 dark:text-white mb-6">
            <span className="gradient-text">Education</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-300">
            A strong academic foundation in cloud computing and information security.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {education.map((edu, index) => {
            const Icon = iconMap[index] || GraduationCap
            return (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                whileHover={{ y: -6 }}
                className="group p-8 rounded-3xl bg-slate-50/80 border border-slate-200 shadow-xl shadow-slate-900/5 backdrop-blur-xl dark:border-slate-700/60 dark:bg-slate-900/60 dark:shadow-slate-950/10 hover:border-primary/20 dark:hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300"
              >
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <Icon className="w-7 h-7" />
                </div>

                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                  {edu.degree}
                </h3>
                {edu.field && (
                  <p className="text-slate-600 dark:text-slate-300 mb-2 leading-relaxed">
                    {edu.field}
                  </p>
                )}
                {edu.status && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border border-emerald-200 bg-emerald-50/80 text-xs font-semibold text-emerald-700 shadow-sm dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-400">
                    {edu.status}
                  </span>
                )}
                <p className="text-sm text-primary font-medium mb-2">
                  {edu.institution}
                </p>
                {edu.period && (
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">
                    {edu.period}
                  </p>
                )}
                {edu.notes && (
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-2">
                    {edu.notes}
                  </p>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
