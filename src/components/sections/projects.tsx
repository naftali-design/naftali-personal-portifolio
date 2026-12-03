"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import Image from "next/image"
import { projects } from "@/data/projects"
import { ExternalLink, Github, ArrowUpRight, FileImage } from "lucide-react"

export default function Projects() {
  const [expandedId, setExpandedId] = useState<number | null>(null)
  const [brokenImages, setBrokenImages] = useState<Set<number>>(new Set())

  return (
    <section id="projects" className="py-32 bg-white dark:bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-primary font-semibold mb-4">
            Selected Work
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-950 dark:text-white mb-6">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-300">
            Real-world solutions built with modern technologies and security-first thinking.
          </p>
        </motion.div>

        <div className="space-y-8">
          {projects.map((project, index) => {
            const isExpanded = expandedId === project.id
            const isEven = index % 2 === 0

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: index * 0.1 }}
                className="group"
              >
                <div
                  className={`relative overflow-hidden rounded-3xl border border-slate-200 bg-white/80 shadow-xl shadow-slate-900/5 backdrop-blur-xl dark:border-slate-700/60 dark:bg-slate-900/60 dark:shadow-slate-950/10 hover:border-primary/20 dark:hover:border-primary/30 transition-all duration-500 ${
                    isExpanded ? "ring-1 ring-primary/20" : ""
                  }`}
                >
                    <div className="grid lg:grid-cols-2 gap-0">
                      {brokenImages.has(project.id) ? (
                        <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[400px] bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 overflow-hidden flex items-center justify-center p-6">
                          <div className="text-center p-8">
                            <FileImage className="h-12 w-12 mx-auto mb-3 text-slate-400 dark:text-slate-500" />
                            <p className="text-lg font-medium text-slate-900 dark:text-white">{project.title}</p>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Image unavailable</p>
                          </div>
                        </div>
                      ) : (
                        <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[400px] bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 overflow-hidden p-6">
                          <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            className="w-full h-full object-contain object-position-center"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            priority={index === 0}
                            onError={() => setBrokenImages((prev) => new Set([...prev, project.id]))}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="text-6xl font-black text-slate-300 dark:text-slate-600 tracking-tighter z-10">
                              {project.number}
                            </div>
                          </div>
                        </div>
                      )}

                    <div className="p-8 lg:p-10 flex flex-col">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-primary/10 text-primary dark:bg-primary/15 dark:text-primary-soft mb-3">
                            Project {project.number}
                          </span>
                          <h3 className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                            {project.title}
                          </h3>
                        </div>
                        <ArrowUpRight className="h-6 w-6 text-slate-400 group-hover:text-primary transition-colors shrink-0 mt-1" />
                      </div>

                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                        {project.description}
                      </p>

                      <div className="space-y-4 mb-6">
                        <div>
                          <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 font-semibold mb-2">
                            Problem
                          </p>
                          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            {project.problem}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 font-semibold mb-2">
                            Solution
                          </p>
                          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            {project.solution}
                          </p>
                        </div>
                      </div>

                      <div className="mb-6">
                        <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 font-semibold mb-3">
                          Technologies
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-3 py-1.5 text-xs font-medium rounded-full bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 mt-auto pt-4 border-t border-slate-200 dark:border-slate-700">
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          Role: <span className="font-medium text-slate-700 dark:text-slate-300">{project.role}</span>
                        </span>
                        <div className="flex gap-3 ml-auto">
                          <a
                            href={project.liveDemo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-white text-sm font-medium hover:bg-primary-dark transition-colors"
                          >
                            <ExternalLink className="w-4 h-4" />
                            Live Demo
                          </a>
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                          >
                            <Github className="w-4 h-4" />
                            Code
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
