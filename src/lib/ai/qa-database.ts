import { personalInfo } from "@/data/personal"
import { education } from "@/data/education"
import { experience } from "@/data/experience"
import { certifications } from "@/data/certifications"
import { skills } from "@/data/skills"
import { projects } from "@/data/projects"
import type { QAEntry } from "./types"

const { name, location, email, phone, whatsapp, linkedin, github, cv } = personalInfo

const educationAnswer = education
  .map((edu) => {
    const parts = [
      `${edu.degree}${edu.field ? ` in ${edu.field}` : ""}`,
      `at ${edu.institution}`,
      edu.period ? `(${edu.period})` : "",
      edu.status ? edu.status : "",
      edu.notes ? edu.notes : "",
    ]
    return parts.filter(Boolean).join(" ")
  })
  .join("\n\n")

const certificationsAnswer = certifications
  .map(
    (c) =>
      `${c.title} — ${c.issuer} (${c.date})${c.credentialNumber ? `, credential number ${c.credentialNumber}` : ""}`,
  )
  .join("\n\n")

const experienceAnswer = experience
  .map(
    (e) =>
      `${e.title} at ${e.company}${e.type ? ` (${e.type})` : ""} (${e.period}). ${e.summary}`,
  )
  .join("\n\n")

const skillsAnswer = Object.entries(skills)
  .map(([category, technologies]) => `${category}: ${technologies.join(", ")}`)
  .join("\n\n")

const cybersecurityList = skills["Cybersecurity"].join(", ")
const cloudList = [
  "AWS",
  "Azure",
  "GCP",
  "Huawei Cloud",
  "Docker",
  "Kubernetes",
  "Terraform",
  "VPCs",
  "Load balancers",
].join(", ")
const toolsList = skills["Databases and Tools"].join(", ")

const projectsListAnswer = projects
  .map((p) => `${p.number}. ${p.title} — ${p.description}`)
  .join("\n\n")

const interests = [
  "Cloud Security Architecture",
  "Ethical Hacking",
  "Penetration Testing",
  "Backend/API Development",
  "DevSecOps",
  "Digital Governance",
  "Cloud Computing",
  "Cybersecurity",
]

const unknownAnswer =
  "I don't have enough information about that in Naftali's portfolio yet. You can ask me about his education, certifications, experience, skills, projects, or contact information."

const greetingAnswer =
  "Hi! I'm Naftali's portfolio assistant. I can tell you about Naftali's education, certifications, experience, skills, projects, and contact information. What would you like to know?"

function projectDetail(p: { id: number; number: string; title: string; description: string; problem: string; solution: string; technologies: string[]; role: string; liveDemo: string; github: string }): string {
  let answer = `${p.title} (Project ${p.number}). ${p.description} Problem: ${p.problem} Solution: ${p.solution} Technologies: ${p.technologies.join(", ")}. Role: ${p.role}. Live demo: ${p.liveDemo}. GitHub: ${p.github}`
  if (p.title.toLowerCase().includes("healthcare")) {
    answer += " Note: this is a research project exploring cloud computing and information security for healthcare data management in Kenya; it is not a deployed application."
  }
  return answer
}

function projectTechnologies(p: { title: string; technologies: string[] }): string {
  return `${p.title} was built with ${p.technologies.join(", ")}.`
}

export const qaDatabase: QAEntry[] = [
  {
    id: "about",
    category: "about",
    keywords: [
      "who", "are", "you", "naftali", "about", "profile", "yourself",
      "introduction", "professional", "background", "name", "person",
    ],
    questions: [
      "Who are you?",
      "Tell me about yourself.",
      "Who is Naftali?",
      "Tell me about Naftali.",
      "What is your professional background?",
    ],
    answer: `${name} is a Cloud Computing & Cybersecurity Professional, Full-Stack Developer, and ICT Professional based in ${location}. He is a BSc graduate in Cloud Computing and Information Security from Machakos University (2022–2026). His professional focus is on cloud computing, cybersecurity, software development, and ICT, with the aim of building secure, scalable and meaningful digital solutions.`,
  },
  {
    id: "education",
    category: "education",
    keywords: [
      "education", "study", "studied", "degree", "university", "school",
      "machakos", "bsc", "bachelor", "kcse", "kcpe", "college",
    ],
    questions: [
      "What did you study?",
      "Which university did you attend?",
      "What is your degree?",
      "Tell me about your education.",
    ],
    answer: educationAnswer,
  },
  {
    id: "certifications",
    category: "certifications",
    keywords: [
      "certification", "certificate", "certified", "huawei", "dot", "ict authority",
      "credential", "training", "award", "badge",
    ],
    questions: [
      "What certifications do you have?",
      "Tell me about his certifications.",
      "What certificates does Naftali hold?",
    ],
    answer: certificationsAnswer,
  },
  {
    id: "experience",
    category: "experience",
    keywords: [
      "experience", "work", "worked", "job", "intern", "internship", "ict authority",
      "foreman", "construction", "akvo", "coffee", "employment", "career", "attaché",
    ],
    questions: [
      "Tell me about your experience.",
      "Where have you worked?",
      "What did you do at ICT Authority?",
    ],
    answer: experienceAnswer,
  },
  {
    id: "skills",
    category: "skills",
    keywords: [
      "skill", "skills", "technical", "technology", "know", "proficient",
      "expertise", "programming", "language", "tool", "abilities",
    ],
    questions: [
      "What are his technical skills?",
      "What skills does Naftali have?",
      "Tell me about his skills.",
    ],
    answer: skillsAnswer,
  },
  {
    id: "cybersecurity",
    category: "cybersecurity",
    keywords: [
      "cybersecurity", "security", "hacking", "penetration", "nmap", "wireshark",
      "metasploit", "siem", "cryptography", "incident response", "cia triad",
      "firewall", "ethical hacking",
    ],
    questions: [
      "Are you experienced in cybersecurity?",
      "Tell me about his cybersecurity background.",
      "What cybersecurity skills does he have?",
    ],
    answer: `Cybersecurity: ${cybersecurityList}.`,
  },
  {
    id: "cloud",
    category: "cloud",
    keywords: [
      "cloud", "aws", "azure", "gcp", "huawei cloud", "docker", "kubernetes",
      "terraform", "virtualization", "infrastructure", "iaas", "vpc", "load balancer",
    ],
    questions: [
      "What cloud computing skills do you have?",
      "Tell me about his cloud experience.",
      "Which cloud platforms does he know?",
    ],
    answer: `Cloud computing: ${cloudList}.`,
  },
  {
    id: "programming",
    category: "programming",
    keywords: [
      "programming", "language", "python", "javascript", "typescript", "code",
      "developer", "coding", "framework", "react", "nextjs", "fastapi",
    ],
    questions: [
      "Which programming languages do you know?",
      "What programming languages does he know?",
      "Tell me about his programming skills.",
    ],
    answer:
      "Naftali works with Python, JavaScript, and TypeScript. He also uses these technologies in web development projects involving React, Next.js, and FastAPI.",
  },
  {
    id: "tools",
    category: "tools",
    keywords: [
      "tool", "tools", "git", "github", "vscode", "linux", "bash", "platform",
      "database", "postgresql", "mysql", "mongodb", "devops",
    ],
    questions: [
      "What tools do you use?",
      "Tell me about his tools and technologies.",
    ],
    answer: `Tools and technologies: ${toolsList}.`,
  },
  {
    id: "projects",
    category: "projects",
    keywords: [
      "project", "projects", "work", "portfolio", "show", "built", "developed",
      "voting", "joy agro", "gidkar", "healthcare", "website", "application",
    ],
    questions: [
      "Show me your work.",
      "Tell me about his projects.",
      "What projects has he built?",
      "Tell me about his portfolio projects.",
    ],
    answer: `${projectsListAnswer} Note: the Healthcare Cloud Computing Research is a research project, not a deployed application.`,
    projectId: undefined,
  },
  {
    id: "project-voting",
    category: "projects",
    keywords: [
      "voting", "student voting", "online student voting", "secure cloud voting",
      "election", "secure cloud-based voting platform", "voting system",
    ],
    questions: [
      "Tell me about the voting system.",
      "Tell me about your voting system.",
      "Online Student Voting System.",
      "Secure Cloud Voting Platform.",
    ],
    projectId: 3,
    answer: () => {
      const p = projects.find((x) => x.id === 3)
      return p ? projectDetail(p) : ""
    },
  },
  {
    id: "project-joy-agro",
    category: "projects",
    keywords: [
      "joy agro", "joy agro consults", "agro", "agriculture", "consults",
      "coffee agronomy",
    ],
    questions: [
      "Tell me about Joy Agro Consults.",
      "What is Joy Agro Consults?",
    ],
    projectId: 1,
    answer: () => {
      const p = projects.find((x) => x.id === 1)
      return p ? projectDetail(p) : ""
    },
  },
  {
    id: "project-gidkar",
    category: "projects",
    keywords: [
      "gidkar", "gidkar contractors", "construction", "contractors", "building",
    ],
    questions: [
      "Tell me about Gidkar Contractors Limited.",
      "What is Gidkar Contractors?",
    ],
    projectId: 2,
    answer: () => {
      const p = projects.find((x) => x.id === 2)
      return p ? projectDetail(p) : ""
    },
  },
  {
    id: "project-healthcare",
    category: "projects",
    keywords: [
      "healthcare", "cloud computing research", "healthcare data", "medical",
      "hospital", "research",
    ],
    questions: [
      "Tell me about the healthcare research.",
      "Healthcare Cloud Computing Research.",
      "What is your healthcare research about?",
    ],
    projectId: 4,
    answer: () => {
      const p = projects.find((x) => x.id === 4)
      return p ? projectDetail(p) : ""
    },
  },
  {
    id: "contact",
    category: "contact",
    keywords: [
      "contact", "email", "phone", "reach", "call", "whatsapp", "linkedin",
      "github", "hire", "get in touch", "address", "location", "neryi", "kenya",
      "cv", "resume",
    ],
    questions: [
      "How can I contact you?",
      "How can I reach you?",
      "What is your email?",
      "What is your phone number?",
      "Where are you located?",
    ],
    answer: `Contact Naftali: Email: ${email}, Phone: ${phone}, WhatsApp: ${whatsapp}, LinkedIn: ${linkedin}, GitHub: ${github}. Location: ${location}. CV: ${cv}`,
  },
  {
    id: "github",
    category: "github",
    keywords: [
      "github", "repository", "repositories", "repo", "code", "source",
    ],
    questions: [
      "Where is your GitHub?",
      "Tell me about his GitHub repositories.",
    ],
    answer: `Naftali's GitHub is ${github}. His public repositories include the portfolio projects: Joy Agro Consults, Gidkar Contractors Limited, the Secure Cloud-Based Voting Platform (Online Student Voting System), and the Healthcare Cloud Computing Research.`,
  },
  {
    id: "interests",
    category: "interests",
    keywords: [
      "interest", "interests", "career", "goal", "passion", "focus",
      "devsecops", "ethical hacking", "digital governance",
      "cloud security architecture",
    ],
    questions: [
      "What are his career interests?",
      "What is Naftali interested in?",
      "Tell me about his professional interests.",
    ],
    answer: `Naftali's career interests include: ${interests.join(", ")}.`,
  },
]

export { unknownAnswer, greetingAnswer, projectTechnologies, projectDetail }
