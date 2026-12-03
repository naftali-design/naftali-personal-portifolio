"use client"

import { motion } from "framer-motion"
import Navbar from "@/components/navbar"
import Hero from "@/components/sections/hero"
import About from "@/components/sections/about"
import Statistics from "@/components/sections/statistics"
import Skills from "@/components/sections/skills"
import CloudInfrastructure from "@/components/sections/cloud-infrastructure"
import Experience from "@/components/sections/experience"
import Projects from "@/components/sections/projects"
import GitHubSection from "@/components/sections/github"
import Research from "@/components/sections/research"
import Journey from "@/components/sections/journey"
import BlogSection from "@/components/sections/blog"
import Education from "@/components/sections/education"
import Certifications from "@/components/sections/certifications"
import Services from "@/components/sections/services"
import Resume from "@/components/sections/resume"
import Contact from "@/components/sections/contact"
import Footer from "@/components/footer"
import { BackToTop } from "@/components/back-to-top"
import { ScrollProgress } from "@/components/scroll-progress"
import { LoadingScreen } from "@/components/loading-screen"
import SmoothScroll from "@/components/smooth-scroll"
import AIChatWidget from "@/components/ai-assistant"

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Naftali Maina Mitiini",
  jobTitle: "Cloud Computing & Cybersecurity Professional",
  email: "mailto:naftalimaina2030@gmail.com",
  telephone: "+254791337479",
  url: "https://naftalimaina.dev",
  sameAs: [
    "https://github.com/naftali-design",
    "https://linkedin.com/in/naftalimaina",
  ],
  description:
    "Portfolio of Naftali Maina, a cloud computing, cybersecurity, and software development professional from Kenya.",
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <LoadingScreen />
      <SmoothScroll />
      <ScrollProgress />
      <BackToTop />
      <Navbar />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <main>
          <Hero />
          <About />
          <Statistics />
          <Skills />
          <CloudInfrastructure />
          <Experience />
          <Projects />
          <GitHubSection />
          <Research />
          <Journey />
          <BlogSection />
          <Education />
          <Certifications />
          <Services />
          <Resume />
          <Contact />
        </main>
      </motion.div>
      <AIChatWidget />
      <Footer />
    </>
  )
}
