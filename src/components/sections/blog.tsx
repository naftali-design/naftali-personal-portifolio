"use client"

import { motion } from "framer-motion"

const categories = ["Cloud Computing", "Cybersecurity", "Web Development", "Research"]

const posts = [
  {
    title: "Designing Resilient Cloud Architectures",
    category: "Cloud Computing",
    excerpt: "Architect systems for scalability, resilience and secure cloud operations.",
    link: "#",
  },
  {
    title: "Practical Cybersecurity Controls for SMEs",
    category: "Cybersecurity",
    excerpt: "A guide to strong security posture, monitoring and threat response.",
    link: "#",
  },
  {
    title: "Modern Web Experiences with Next.js",
    category: "Web Development",
    excerpt: "Build premium interfaces with interactions, performance and polished UI.",
    link: "#",
  },
  {
    title: "Cloud Data Research for Healthcare",
    category: "Research",
    excerpt: "Exploring secure data workflows and cloud collaboration for health tech.",
    link: "#",
  },
]

export default function BlogSection() {
  return (
    <section id="blog" className="py-20 bg-gray-50 dark:bg-slate-950 section-snap">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400 mb-4">
            Technical Blog
          </p>
          <h2 className="text-4xl md:text-5xl font-bold">Insights, research and developer stories</h2>
          <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-300 mt-4">
            Explore curated content around cloud computing, cybersecurity, modern web development, and research-driven solutions.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-4">
            {categories.map((category) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: categories.indexOf(category) * 0.08 }}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-600 dark:text-cyan-300 mb-3">{category}</p>
                <p className="text-slate-700 dark:text-slate-300 leading-7">Premium editorial coverage for {category.toLowerCase()} strategy, tools and best practices.</p>
              </motion.div>
            ))}
          </div>

          <div className="grid gap-6">
            {posts.map((post, index) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.1 }}
                className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-2xl shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-950"
              >
                <div className="mb-4 flex items-center justify-between gap-3 text-slate-500 dark:text-slate-400">
                  <span className="text-xs uppercase tracking-[0.32em] font-semibold">{post.category}</span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700 dark:bg-slate-800 dark:text-slate-200">Read more</span>
                </div>
                <h3 className="text-2xl font-semibold text-slate-950 dark:text-white mb-3">{post.title}</h3>
                <p className="text-slate-600 dark:text-slate-300 leading-7 mb-6">{post.excerpt}</p>
                <a href={post.link} className="text-primary font-semibold hover:text-secondary transition-colors">
                  Explore article →
                </a>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
