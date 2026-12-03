"use client"

import { motion } from "framer-motion"
import { personalInfo } from "@/data/personal"
import { Shield, Cloud, Code, Network } from "lucide-react"

const highlights = [
  {
    icon: Cloud,
    title: "Cloud Computing",
    description:
      "BSc graduate specializing in cloud architecture, virtualization, and infrastructure-as-code across AWS, Azure, and GCP.",
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description:
      "Hands-on experience with penetration testing, SIEM, incident response, and security-first system design.",
  },
  {
    icon: Code,
    title: "Full-Stack Development",
    description:
      "Building modern web applications with React, Next.js, FastAPI, and TypeScript for production-grade solutions.",
  },
  {
    icon: Network,
    title: "ICT Infrastructure",
    description:
      "Practical exposure through ICT Authority internship in systems administration, network operations, and digital transformation.",
  },
]

export default function About() {
  return (
    <section id="about" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-50/50 to-transparent dark:via-slate-900/50" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-primary font-semibold mb-4">
            About Me
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-950 dark:text-white mb-6">
            Building secure systems,<br />
            <span className="gradient-text">one solution at a time.</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            A Kenyan technology professional passionate about bridging the gap between cloud innovation and cybersecurity resilience.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <p className="text-xl leading-8 text-slate-700 dark:text-slate-300">
              I&apos;m a <strong>BSc graduate in Cloud Computing and Information Security</strong> from Machakos University with a deep passion for building secure, scalable digital systems.
            </p>
            <p className="text-lg leading-8 text-slate-600 dark:text-slate-400">
              My journey spans hands-on experience at the <strong>ICT Authority</strong>, leadership in construction technology at <strong>Gidkar Contractors</strong>, agricultural data systems with <strong>Akvo Foundation</strong>, and academic research in healthcare cloud security.
            </p>
            <p className="text-lg leading-8 text-slate-600 dark:text-slate-400">
              I specialize in crafting solutions that sit at the intersection of <strong>cloud architecture</strong>, <strong>cybersecurity</strong>, and <strong>modern web development</strong> — transforming complex requirements into elegant, secure, and scalable systems.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="grid grid-cols-2 gap-4"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-xl shadow-slate-900/5 backdrop-blur-xl dark:border-slate-700/60 dark:bg-slate-900/60 dark:shadow-slate-950/10 hover:border-primary/20 dark:hover:border-primary/30 transition-colors"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { label: "Location", value: personalInfo.location },
            { label: "Email", value: personalInfo.email },
            { label: "Phone", value: personalInfo.phone },
            { label: "Focus", value: "Secure Cloud Systems" },
          ].map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-lg shadow-slate-900/5 backdrop-blur-xl dark:border-slate-700/60 dark:bg-slate-900/60"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 mb-2 font-medium">
                {item.label}
              </p>
              <p className="text-base font-semibold text-slate-900 dark:text-white">
                {item.value}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
