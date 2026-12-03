export const portfolioKnowledge = {
  personal: {
    name: "Naftali Maina Mitiini",
    location: "Nyeri, Kenya",
    email: "naftalimaina2030@gmail.com",
    phone: "0791337479",
    whatsapp: "https://wa.me/254791337479",
    linkedin: "https://linkedin.com/in/naftalimaina",
    github: "https://github.com/naftalimaina",
    cv: "/api/cv",
    professionalFocus: [
      "Cloud Computing",
      "Cybersecurity",
      "Software Development",
      "ICT",
    ],
    tagline: "Building secure, scalable and meaningful digital solutions.",
    summary:
      "Cloud Computing & Cybersecurity Professional | Full-Stack Developer | ICT Professional | Information Security Enthusiast. BSc graduate in Cloud Computing and Information Security from Machakos University (2022-2026).",
  },

  education: [
    {
      degree: "Bachelor of Science",
      field: "Cloud Computing and Information Security",
      institution: "Machakos University",
      period: "2022 – 2026",
      description:
        "Comprehensive degree covering cloud architecture, information security, networking, and software development.",
    },
    {
      degree: "KCSE",
      institution: "Nyeri High School",
      period: "",
      description: "High school education",
    },
    {
      degree: "KCPE",
      institution: "St Teresa Kanyange Primary School",
      period: "",
      description: "Primary education",
    },
  ],

  experience: [
    {
      id: 1,
      title: "ICT Attaché / Intern",
      company: "ICT Authority",
      period: "May 2025 – July 2025",
      responsibilities: [
        "IT support and troubleshooting",
        "Systems administration",
        "User support and helpdesk",
        "Network operations monitoring",
        "ICT infrastructure maintenance",
        "Government digital transformation exposure",
      ],
      description:
        "Gained hands-on experience in government ICT operations, including IT support, systems administration, network monitoring, and user support within the ICT Authority.",
    },
    {
      id: 2,
      title: "Data Collector & Coffee Enumerator",
      company: "Akvo Foundation / Othaya Farmers Cooperative Society",
      period: "September – December 2025",
      responsibilities: [
        "Digital data collection",
        "Farmer enumeration",
        "Data validation and quality assurance",
        "Agricultural data management",
        "Digital data collection platforms",
      ],
      description:
        "Conducted digital data collection and enumeration for agricultural projects, focusing on coffee farmers and data validation using digital platforms.",
    },
    {
      id: 3,
      title: "Construction Site Foreman",
      company: "Gidkar Contractors Limited",
      period: "2023–2025",
      responsibilities: [
        "Site supervision and oversight",
        "Team management and leadership",
        "Project coordination and planning",
        "Construction logistics",
        "Technical problem solving",
        "Safety and quality management",
      ],
      description:
        "Led construction site operations at Gidkar Contractors, managing teams, coordinating projects, and ensuring safety and quality standards.",
    },
  ],

  skills: {
    cloud: {
      title: "Cloud Computing",
      technologies: ["AWS", "Azure", "Google Cloud", "Virtualization", "Docker", "Kubernetes", "Terraform"],
      description: "Expertise in cloud platforms, containerization, and infrastructure as code.",
    },
    cybersecurity: {
      title: "Cybersecurity",
      technologies: [
        "Network Security",
        "Ethical Hacking",
        "Nmap",
        "Wireshark",
        "Metasploit",
        "SIEM",
        "Cryptography",
        "Incident Response",
      ],
      description: "Security-focused mindset with hands-on penetration testing and security tooling experience.",
    },
    networking: {
      title: "Networking",
      technologies: ["TCP/IP", "OSI Model", "VLAN", "VPN", "Firewalls", "Routing", "Switching"],
      description: "Strong foundation in network architecture, protocols, and security.",
    },
    development: {
      title: "Development",
      technologies: ["Python", "JavaScript", "TypeScript", "React", "Next.js", "FastAPI"],
      description: "Full-stack development capabilities with modern frameworks and languages.",
    },
    databases: {
      title: "Databases",
      technologies: ["PostgreSQL", "MySQL", "MongoDB"],
      description: "Database design and management across SQL and NoSQL systems.",
    },
    tools: {
      title: "Tools & Platforms",
      technologies: ["Git", "GitHub", "VS Code", "Linux", "Bash"],
      description: "Proficient with industry-standard development and operations tools.",
    },
  },

  projects: [
    {
      id: 1,
      number: "01",
      title: "Secure Cloud-Based Voting Platform",
      description:
        "Secure student elections platform built with modern authentication, data integrity, and confidentiality features.",
      problem:
        "Student elections often lack secure, transparent, and verifiable voting mechanisms, leading to trust issues and potential fraud.",
      solution:
        "Built a cloud-based voting platform using React and FastAPI with JWT authentication, HTTPS/TLS encryption, and PostgreSQL for secure vote handling and data integrity.",
      technologies: ["React", "FastAPI", "Python", "PostgreSQL", "JWT", "HTTPS/TLS"],
      role: "Full-Stack Developer & Architect",
      liveDemo: "https://naftalimaina.dev/secure-cloud-voting",
      github: "https://github.com/naftali-design/online-student-voting-system",
      tags: ["Cybersecurity", "Cloud", "Full-Stack", "Authentication"],
    },
    {
      id: 2,
      number: "02",
      title: "Joy Agro Consults",
      description:
        "Agricultural economics and coffee agronomy consultancy website with modern responsive design.",
      problem:
        "Joy Agro Consults needed a professional digital presence to showcase agricultural consultancy services and reach more clients.",
      solution:
        "Developed a modern, responsive business website using Next.js and Tailwind CSS with conversion-focused content and smooth user experience.",
      technologies: ["Next.js", "Tailwind CSS", "TypeScript"],
      role: "Full-Stack Developer",
      liveDemo: "https://naftalimaina.dev/joy-agro-consults",
      github: "https://github.com/naftali-design/joy-agro-consults",
      tags: ["Web Development", "Business", "Consultancy"],
    },
    {
      id: 3,
      number: "03",
      title: "Gidkar Contractors Limited",
      description:
        "Construction company website with service detail pages, portfolio gallery, and digital business presence.",
      problem:
        "Gidkar Contractors needed a professional online presence to showcase construction projects and services to potential clients.",
      solution:
        "Built a comprehensive business website using React and Next.js with project portfolios, service descriptions, and enquiry capabilities.",
      technologies: ["React", "Next.js", "Tailwind CSS"],
      role: "Full-Stack Developer",
      liveDemo: "https://naftalimaina.dev/gidkar-contractors",
      github: "https://github.com/naftali-design/gidkar-contractors-limited",
      tags: ["Web Development", "Business", "Construction"],
    },
    {
      id: 4,
      number: "04",
      title: "Healthcare Cloud Computing Research",
      description:
        "Research project exploring cloud computing and information security for healthcare data management in Kenya.",
      problem:
        "Kenyan healthcare facilities face significant challenges in data management, including privacy concerns, accessibility issues, and scalability limitations.",
      solution:
        "Conducted comprehensive research on leveraging cloud computing and information security best practices to improve healthcare data management systems in Kenya.",
      technologies: ["Cloud Security", "Healthcare IT", "Research", "Data Management"],
      role: "Researcher & Analyst",
      liveDemo: "https://naftalimaina.dev/healthcare-data-security",
      github: "https://github.com/naftalimaina/cloud-healthcare-research",
      tags: ["Research", "Cloud Security", "Healthcare", "Data Management"],
    },
  ],

  research: {
    title:
      "Leveraging Cloud Computing and Information Security to Improve Healthcare Data Management in Kenya",
    topics: ["Cloud Security", "Healthcare Data", "Information Security", "Digital Transformation", "Data Management"],
    focus:
      "Cloud-based healthcare data management with security-first architecture",
    methodology:
      "Mixed methods research combining qualitative and quantitative analysis",
    description:
      "A comprehensive research study exploring how cloud computing and information security can transform healthcare data management systems in Kenya, addressing challenges of data privacy, accessibility, and scalability in the healthcare sector.",
  },

  interests: [
    "Cloud Security Architecture",
    "Ethical Hacking",
    "Penetration Testing",
    "Backend/API Development",
    "DevSecOps",
    "Digital Governance",
    "Cloud Computing",
    "Cybersecurity",
  ],

  services: [
    {
      title: "Web Development",
      description: "Building modern, responsive websites and web applications using the latest technologies.",
    },
    {
      title: "Business Websites",
      description: "Developing professional business websites tailored to your company's needs and brand.",
    },
    {
      title: "Cloud Solutions",
      description: "Implementing secure and scalable cloud computing solutions for businesses of all sizes.",
    },
    {
      title: "ICT Support",
      description: "Providing comprehensive ICT support, systems administration, and technical assistance.",
    },
    {
      title: "Backend/API Development",
      description: "Building robust backend systems and RESTful APIs with secure authentication and data handling.",
    },
    {
      title: "Cybersecurity-Oriented Solutions",
      description: "Implementing security best practices, penetration testing, and secure system architecture.",
    },
    {
      title: "Technical Consultation",
      description: "Expert consultation on ICT systems, cloud strategy, security, and digital transformation.",
    },
  ],

  journey: [
    {
      phase: "Education",
      description: "Built strong academic foundation in Cloud Computing and Information Security at Machakos University.",
      icon: "GraduationCap",
    },
    {
      phase: "Technology",
      description: "Explored programming, networking, and cloud technologies through coursework and self-directed learning.",
      icon: "Cpu",
    },
    {
      phase: "ICT Experience",
      description: "Gained real-world exposure through ICT Authority internship and hands-on systems administration.",
      icon: "Briefcase",
    },
    {
      phase: "Software Development",
      description: "Built production-ready web applications including voting platforms, business websites, and consultancy platforms.",
      icon: "Code",
    },
    {
      phase: "Cloud & Security",
      description: "Deepened expertise in cloud architecture, cybersecurity tools, and secure system design principles.",
      icon: "Shield",
    },
    {
      phase: "Professional Growth",
      description: "Continuously expanding skills in DevSecOps, ethical hacking, and cloud security architecture.",
      icon: "TrendingUp",
    },
  ],
}

export type PortfolioKnowledge = typeof portfolioKnowledge
