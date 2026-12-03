"use client"

import { motion } from "framer-motion"
import { Github, Star, Folder, Activity } from "lucide-react"

const repoCards = [
  {
    name: "Joy Agro Consults",
    description: "A premium agricultural consultancy platform with strong conversion design.",
    tags: ["Next.js", "Tailwind", "TypeScript"],
    url: "https://github.com/naftali-design/joy-agro-consults",
  },
  {
    name: "Gidkar Contractors",
    description: "Construction services website with modern portfolio and lead generation.",
    tags: ["React", "Next.js", "UI"],
    url: "https://github.com/naftali-design/gidkar-contractors-limited",
  },
  {
    name: "Secure Cloud Voting",
    description: "Secure voting system built for privacy and cloud-native deployment.",
    tags: ["FastAPI", "PostgreSQL", "Security"],
    url: "https://github.com/naftali-design/online-student-voting-system",
  },
]

export default function GitHubSection() {
  return (
    <section id="github" className="py-20 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white section-snap">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-sky-200">
              <Star className="h-4 w-4 text-cyan-300" />
              GitHub Contribution Showcase
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">GitHub & Open Source Impact</h2>
            <p className="max-w-xl text-slate-300 leading-8">
              Explore repository highlights, contribution rhythms, and code-focused milestones from the GitHub profile of naftalimaina.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                <p className="text-xs uppercase tracking-[0.28em] text-sky-300 mb-3">Profile Metrics</p>
                <p className="text-slate-100 leading-7">Active open source contributions, repository growth, and modern cloud research work.</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                <p className="text-xs uppercase tracking-[0.28em] text-sky-300 mb-3">Contribution Graph</p>
                <p className="text-slate-100 leading-7">Monthly commit cadence and developer momentum visualized for portfolio visitors.</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="grid gap-6"
          >
            <div className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/40">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5 text-center">
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-400 mb-3">Contribution Graph</p>
                  <img
                    src="https://ghchart.rshah.org/naftalimaina"
                    alt="GitHub contributions graph"
                    className="w-full rounded-3xl border border-white/10 bg-slate-950"
                    loading="lazy"
                  />
                </div>
                <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-400 mb-3">Top languages</p>
                  <img
                    src="https://github-readme-stats.vercel.app/api/top-langs/?username=naftalimaina&layout=compact&theme=dark"
                    alt="Top languages"
                    className="w-full rounded-3xl border border-white/10 bg-slate-950"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              {repoCards.map((repo, index) => (
                <motion.a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: index * 0.08, duration: 0.7 }}
                  className="group rounded-[1.75rem] border border-white/10 bg-white/5 p-6 transition hover:border-cyan-300/40 hover:bg-slate-900/80"
                >
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="inline-flex items-center gap-2 rounded-full bg-cyan-500/10 px-3 py-2 text-xs uppercase tracking-[0.28em] text-cyan-200">
                      <Folder className="h-4 w-4" /> Repository
                    </div>
                    <div className="rounded-full bg-white/10 px-3 py-2 text-xs text-slate-300">View</div>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">{repo.name}</h3>
                  <p className="text-slate-400 leading-7 mb-4">{repo.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {repo.tags.map((tag) => (
                      <span key={tag} className="rounded-full bg-slate-950/70 px-3 py-1 text-xs text-slate-200">
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
