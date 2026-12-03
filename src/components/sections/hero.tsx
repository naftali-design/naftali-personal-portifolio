"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { gsap } from "gsap"
import Image from "next/image"
import {
  Download,
  FolderOpen,
  MessageCircle,
  Github,
  Linkedin,
  Mail,
  MessageSquare,
  ArrowDown,
  Shield,
  Cloud,
  Code,
  Network,
} from "lucide-react"
import { personalInfo } from "@/data/personal"
import { heroTitles } from "@/data/hero"

const AnimatedTitle = () => {
  const titles = heroTitles
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % titles.length)
    }, 2800)

    return () => clearInterval(interval)
  }, [titles.length])

  return (
    <div className="h-10 md:h-12 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.span
          key={currentIndex}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="inline-block text-xl md:text-3xl font-semibold text-primary"
        >
          {titles[currentIndex]}
        </motion.span>
      </AnimatePresence>
    </div>
  )
}

const floatingIcons = [
  { icon: Shield, delay: 0, x: "10%", y: "15%" },
  { icon: Cloud, delay: 0.5, x: "80%", y: "20%" },
  { icon: Code, delay: 1, x: "15%", y: "70%" },
  { icon: Network, delay: 1.5, x: "75%", y: "65%" },
]

export default function Hero() {
  useEffect(() => {
    gsap.to(".hero-particle", {
      duration: 8,
      y: "+=24",
      x: "+=18",
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      stagger: 0.5,
    })
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
    },
  }

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(37,99,235,0.08),transparent_50%),radial-gradient(circle_at_80%_50%,rgba(6,182,212,0.05),transparent_40%)] dark:bg-[radial-gradient(circle_at_50%_-20%,rgba(37,99,235,0.12),transparent_50%),radial-gradient(circle_at_80%_50%,rgba(6,182,212,0.06),transparent_40%)]" />

      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="hero-particle absolute rounded-full"
            style={{
              width: `${80 + i * 20}px`,
              height: `${80 + i * 20}px`,
              top: `${10 + i * 15}%`,
              left: `${i % 2 === 0 ? "5%" : "60%"}`,
              backgroundColor: i % 2 === 0
                ? "rgba(37, 99, 235, 0.12)"
                : "rgba(6, 182, 212, 0.10)",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 lg:pt-40 lg:pb-32">
        <div className="grid gap-16 lg:grid-cols-2 items-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-emerald-200 bg-emerald-50/80 px-4 py-2 text-sm font-semibold text-emerald-700 shadow-sm dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-400">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-75" />
                  <span className="relative rounded-full h-2.5 w-2.5 bg-emerald-500" />
                </span>
                Open to Opportunities
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-6xl xl:text-7xl font-bold tracking-tight text-slate-950 dark:text-white leading-[1.1]"
            >
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-primary via-primary-soft to-secondary bg-clip-text text-transparent">
                Naftali Maina.
              </span>
            </motion.h1>

            <motion.div variants={itemVariants}>
              <AnimatedTitle />
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300"
            >
              I build secure, scalable and meaningful digital solutions across cloud computing, software development, cybersecurity and ICT.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
              <Link href="#projects" className="btn-primary">
                <FolderOpen className="w-4 h-4 mr-2" />
                View My Work
              </Link>
              <Link href="#contact" className="btn-secondary">
                <MessageCircle className="w-4 h-4 mr-2" />
                Let&apos;s Work Together
              </Link>
              <a
                href={personalInfo.cv}
                download
                className="btn-outline"
              >
                <Download className="w-4 h-4 mr-2" />
                Download CV
              </a>
            </motion.div>

            <motion.div variants={itemVariants} className="flex items-center gap-3 pt-2">
              <Link
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </Link>
              <Link
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </Link>
              <Link
                href={`mailto:${personalInfo.email}`}
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </Link>
              <Link
                href={personalInfo.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                aria-label="WhatsApp"
              >
                <MessageSquare className="w-5 h-5" />
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative h-[520px] w-full max-w-lg mx-auto">
              <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 dark:from-primary/15 dark:to-secondary/15 blur-2xl" />

              <div className="relative h-full w-full overflow-hidden rounded-[2.5rem] border border-slate-200/60 bg-white/40 shadow-2xl shadow-slate-900/5 backdrop-blur-xl dark:border-slate-700/40 dark:bg-slate-900/40 dark:shadow-slate-950/20">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.12),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(6,182,212,0.10),transparent_30%)]" />

                <div className="absolute right-6 top-6 flex flex-col gap-4">
                  {floatingIcons.map((item, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1 + idx * 0.15, type: "spring" }}
                      className="w-14 h-14 rounded-2xl bg-white/80 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/40 flex items-center justify-center text-primary shadow-lg shadow-slate-900/5 dark:shadow-slate-950/20"
                      style={{
                        animation: `float ${5 + idx * 0.5}s ease-in-out infinite`,
                        animationDelay: `${idx * 0.4}s`,
                      }}
                    >
                      <item.icon className="h-6 w-6" />
                    </motion.div>
                  ))}
                </div>

                <div className="relative h-full w-full p-4">
                  <Image
                    src="/profile.png"
                    alt="Naftali Maina Mitiini, Cloud Computing and Cybersecurity professional"
                    fill
                    className="object-cover object-position-center"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    priority
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <Link
            href="#about"
            className="flex flex-col items-center gap-2 text-slate-400 transition-colors hover:text-primary"
            aria-label="Scroll down"
          >
            <span className="text-xs uppercase tracking-[0.2em] font-medium">
              Scroll
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown className="h-5 w-5" />
            </motion.div>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
