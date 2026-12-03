"use client"

import Link from "next/link"
import { Github, Linkedin, Mail, MessageCircle, ArrowUpRight } from "lucide-react"
import { personalInfo } from "@/data/personal"
import { motion } from "framer-motion"

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(37,99,235,0.15),transparent_50%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-bold mb-4 tracking-tight"
          >
            Let&apos;s build something <span className="gradient-text">meaningful</span> together.
          </motion.p>
          <p className="text-slate-400 max-w-xl mx-auto">
            I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
        </div>

        <div className="flex justify-center gap-4 mb-12">
          <Link
            href="https://github.com/naftali-design"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 backdrop-blur-xl transition-all hover:border-primary/50 hover:text-white hover:bg-primary/10"
            aria-label="GitHub"
          >
            <Github className="h-5 w-5" />
          </Link>
          <Link
            href="https://linkedin.com/in/naftalimaina"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 backdrop-blur-xl transition-all hover:border-primary/50 hover:text-white hover:bg-primary/10"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-5 w-5" />
          </Link>
          <Link
            href={`mailto:${personalInfo.email}`}
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 backdrop-blur-xl transition-all hover:border-primary/50 hover:text-white hover:bg-primary/10"
            aria-label="Email"
          >
            <Mail className="h-5 w-5" />
          </Link>
          <Link
            href={personalInfo.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 backdrop-blur-xl transition-all hover:border-primary/50 hover:text-white hover:bg-primary/10"
            aria-label="WhatsApp"
          >
            <MessageCircle className="h-5 w-5" />
          </Link>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-white/10">
          <p className="text-sm text-slate-500">
            &copy; 2026 {personalInfo.name}. All rights reserved.
          </p>
          <Link
            href="#home"
            className="inline-flex items-center gap-1 text-sm text-slate-400 hover:text-white transition-colors"
          >
            Back to top <ArrowUpRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </footer>
  )
}
