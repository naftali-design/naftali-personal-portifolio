"use client"

import { motion } from "framer-motion"
import {
  Download,
  GraduationCap,
  Briefcase,
  Code,
  Award,
} from "lucide-react"
import { education } from "@/data/education"
import { experience } from "@/data/experience"
import { skills } from "@/data/skills"
import { certifications } from "@/data/certifications"
import { personalInfo } from "@/data/personal"

export default function Resume() {
  const skillList = Object.values(skills).flat()

  return (
    <section id="resume" className="py-32 bg-slate-50/50 dark:bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-primary font-semibold mb-4">
            Qualifications
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-950 dark:text-white mb-6">
            <span className="gradient-text">Resume</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-300 mb-8">
            A summary of my academic background, professional experience, and technical skills.
          </p>
          <a
            href={personalInfo.cv}
            download
            className="btn-primary inline-flex"
          >
            <Download className="w-4 h-4 mr-2" />
            Download CV
          </a>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="p-8 lg:p-10 rounded-3xl bg-white/80 border border-slate-200 shadow-xl shadow-slate-900/5 backdrop-blur-xl dark:border-slate-700/60 dark:bg-slate-900/60 dark:shadow-slate-950/10">
              <div className="flex items-center gap-4 mb-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                  Education
                </h3>
              </div>
              <div className="space-y-6">
                {education.map((edu) => (
                  <div
                    key={edu.id}
                    className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                      <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                        {edu.degree}
                      </h4>
                      {edu.period && (
                        <span className="text-sm text-primary font-medium">
                          {edu.period}
                        </span>
                      )}
                    </div>
                    {edu.field && (
                      <p className="text-slate-600 dark:text-slate-300 mb-1">
                        {edu.field}
                      </p>
                    )}
                    <p className="text-sm text-primary font-medium">
                      {edu.institution}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="space-y-6"
          >
            <div className="p-6 rounded-3xl bg-white/80 border border-slate-200 shadow-xl shadow-slate-900/5 backdrop-blur-xl dark:border-slate-700/60 dark:bg-slate-900/60 dark:shadow-slate-950/10">
              <div className="flex items-center gap-3 mb-5">
                <Briefcase className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Experience
                </h3>
              </div>
              <div className="space-y-4">
                {experience.map((job) => (
                  <div key={job.id} className="pb-4 border-b border-slate-200 dark:border-slate-700 last:border-0 last:pb-0">
                    <h4 className="font-semibold text-slate-900 dark:text-white text-sm">
                      {job.title}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      {job.company}
                    </p>
                    <p className="text-xs text-primary mt-1">{job.period}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-white/80 border border-slate-200 shadow-xl shadow-slate-900/5 backdrop-blur-xl dark:border-slate-700/60 dark:bg-slate-900/60 dark:shadow-slate-950/10">
              <div className="flex items-center gap-3 mb-5">
                <Code className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Core Skills
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skillList.slice(0, 15).map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-xs font-medium rounded-full bg-primary/10 text-primary dark:bg-primary/15 dark:text-primary-soft"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-white/80 border border-slate-200 shadow-xl shadow-slate-900/5 backdrop-blur-xl dark:border-slate-700/60 dark:bg-slate-900/60 dark:shadow-slate-950/10">
              <div className="flex items-center gap-3 mb-5">
                <Award className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Certifications
                </h3>
              </div>
              <ul className="space-y-3">
                {certifications.map((cert) => (
                  <li
                    key={cert.id}
                    className="text-sm text-slate-600 dark:text-slate-300 flex items-start gap-2"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {cert.title}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
