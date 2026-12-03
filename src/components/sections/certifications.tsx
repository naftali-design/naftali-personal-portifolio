"use client"

import { motion } from "framer-motion"
import { certifications } from "@/data/certifications"
import { Award } from "lucide-react"

export default function Certifications() {
  return (
    <section className="py-20 bg-white dark:bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Certifications</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Professional certifications and training
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-6 rounded-2xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-sm text-slate-900 dark:text-white mb-2">
                {cert.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                Issued by {cert.issuer}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                {cert.date}
              </p>
              {cert.credentialNumber && (
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
                    Credential No.
                  </span>
                  <code className="text-xs font-mono text-slate-700 dark:text-slate-300 break-all">
                    {cert.credentialNumber}
                  </code>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
