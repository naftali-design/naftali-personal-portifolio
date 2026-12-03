"use client"

import { motion } from "framer-motion"
import { experience } from "@/data/experience"
import { Briefcase, Calendar, MapPin } from "lucide-react"

export default function Experience() {
  return (
    <section id="experience" className="py-32 bg-slate-50/50 dark:bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-primary font-semibold mb-4">
            Career Path
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-950 dark:text-white mb-6">
            Professional <span className="gradient-text">Experience</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-300">
            A timeline of roles that shaped my technical and leadership capabilities.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/40 via-secondary/30 to-transparent md:-translate-x-px" />

          <div className="space-y-16 md:space-y-24">
            {experience.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 md:gap-16 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="hidden md:block md:w-1/2" />

                <div className="absolute left-4 md:left-1/2 top-0 w-4 h-4 -translate-x-1/2">
                  <div className="mx-auto h-4 w-4 rounded-full border-4 border-white dark:border-slate-950 bg-primary shadow-lg shadow-primary/30" />
                </div>

                <motion.div
                  whileHover={{ y: -4 }}
                  className="ml-12 md:ml-0 md:w-5/12 p-8 rounded-3xl bg-white/80 border border-slate-200 shadow-xl shadow-slate-900/5 backdrop-blur-xl dark:border-slate-700/60 dark:bg-slate-900/60 dark:shadow-slate-950/10 hover:border-primary/20 dark:hover:border-primary/30 transition-all duration-300"
                >
                  <div className="flex items-center gap-2 text-sm text-primary font-semibold mb-3">
                    <Calendar className="h-4 w-4" />
                    {job.period}
                  </div>

                  {job.type && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border border-slate-200 bg-slate-50 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 mb-3">
                      {job.type}
                    </span>
                  )}

                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
                    {job.title}
                  </h3>

                  <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 mb-5">
                    <MapPin className="h-4 w-4" />
                    {job.company}
                  </div>

                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                    {job.summary}
                  </p>

                  <div className="space-y-2">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 font-semibold mb-3">
                      Responsibilities
                    </p>
                    <ul className="space-y-2">
                      {job.responsibilities.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                        >
                          <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-primary" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
