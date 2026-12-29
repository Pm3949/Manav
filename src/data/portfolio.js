export const profile = {
  name: "Manav Patel",
  monogram: "MP",
  role: "Software & AI Systems Engineer",
  institution: "IIT (ISM) Dhanbad",
  degree: "B.Tech in Electronics & Communication Engineering & B.Tech in Computer Science & Engineering",
  duration: "Oct 2022 – June 2027",
  cgpa: "8.49 / 10.0",
  location: "Dhanbad & Hyderabad, India",
  availability: "Open to 2027 SWE & AI Engineering Roles",
  summary:
    "Undergraduate at IIT (ISM) Dhanbad engineering on-premise LLM inference pipelines, multi-agent AI platforms, real-time full-stack applications, and OS kernel extensions.",
  email: "manavpatel0767@gmail.com",
  github: "https://github.com/Pm3949",
  linkedin: "https://www.linkedin.com/in/manavpatel07",
  resumeUrl: "/Resume.pdf",
  portraitUrl: "/manav.jpg",
};

export const keyMetrics = [
  { value: "8.49 / 10", label: "Dual B.Tech CGPA", detail: "ECE & CSE, IIT (ISM)" },
  { value: "AIR 8,485", label: "JEE Advanced 2022", detail: "Among 150,000 candidates" },
  { value: "900+", label: "DSA Problems Solved", detail: "LeetCode · CF · CodeChef" },
  { value: "40–50%", label: "DB Load Reduction", detail: "Redis gateway in BlinkBot" },
];

export const experience = [
  {
    role: "TechnoRise AI Engineer Intern",
    company: "Tech Mahindra",
    location: "Hyderabad, India",
    duration: "May 2026 – July 2026",
    project: "Project Orion",
    summary:
      "Built secure, localized LLM serving infrastructure and integrated on-premise inference into multi-agent enterprise workflows.",
    points: [
      "Architected an on-premise AI inference pipeline for Project Orion, enabling secure, localized deployment of Large Language Models (e.g., Qwen 2.5) for enterprise applications.",
      "Evaluated high-throughput frameworks and deployed NVIDIA NIM for production serving, alongside a custom FastAPI-based gateway using vLLM for dynamic GPU resource management.",
      "Optimized hardware efficiency by engineering concurrency management, handling cold starts, and resolving FlashInfer environment dependencies without relying on rigid containerization.",
      "Integrated local inference servers into RAG pipelines and multi-agent frameworks (CrewAI) to drive complex, production-ready workflows.",
    ],
    tags: ["vLLM", "NVIDIA NIM", "FastAPI", "CrewAI", "Qwen 2.5", "RAG", "FlashInfer"],
  },
];

export const projects = [
  {
    id: "blinkbot",
    name: "BlinkBot",
    category: "flagship",
    categoryLabel: "AI Platform · Flagship",
    summary:
      "Enterprise-grade AI Agent builder platform enabling custom multi-agent networks, supervisor-delegated routing, and hybrid RAG over private documents.",
    link: "https://github.com/Pm3949/BlinkBot",
    demo: "https://blinkbot.in",
    tags: ["React", "Redux", "FastAPI", "Redis", "LangGraph", "pgvector", "WebSockets"],
    featured: true,
    highlights: [
      "Engineered an enterprise-grade AI Agent builder platform using FastAPI and LangGraph for custom multi-agent networks and supervisor-delegated routing over private documents.",
      "Built an advanced RAG pipeline with pgvector, HyDE, and Cross-Encoder Reranking supporting multi-source ingestion and real-time web search.",
      "Implemented LLM tool calling with a custom API Manager and Human-in-the-Loop (HITL) WebSocket interrupts for safe webhook and database execution.",
      "Designed a secure multi-tenant architecture with Supabase RLS and an automated decoupled billing system for token-based credit deductions.",
      "Deployed Redux state management and a Redis-cached API Gateway, reducing redundant database hits by 40–50%.",
    ],
  },
  {
    id: "subjecthub",
    name: "SubjectHub",
    category: "flagship",
    categoryLabel: "Full-Stack · Flagship",
    summary:
      "Full-stack academic collaboration platform for subject-centric communication, threaded discussions, resource sharing, and role-based workflows.",
    link: "https://github.com/Pm3949/SubjectHub",
    demo: "https://subject-hub-qfy8.vercel.app/",
    tags: ["Next.js", "TypeScript", "Node.js", "Express.js", "MongoDB", "Socket.IO", "JWT"],
    featured: true,
    highlights: [
      "Implemented real-time chat, threaded discussions, notifications, and presence tracking using Socket.IO inside subject channels.",
      "Built modular REST APIs for subjects, announcements, events, messages, resources, and users with JWT authentication and RBAC for students, professors, and class representatives.",
      "Developed academic workflow features including resource uploads, announcements with attachments, calendar events, membership management, and personalized notifications.",
    ],
  },
  {
    id: "xv6-riscv",
    name: "xv6-riscv: Custom System Call Extensions",
    category: "systems",
    categoryLabel: "Systems & OS · Flagship",
    summary:
      "Extended the xv6-riscv operating system kernel in C with custom system calls for blocking IPC, synchronization, signaling, and system monitoring.",
    link: "https://github.com/Pm3949/G27_Project1_xv6CustomizeSystemCalls",
    tags: ["C", "RISC-V", "Operating Systems", "Kernel Space"],
    featured: true,
    highlights: [
      "Collaborated in a team of five to extend the xv6-riscv kernel with custom system calls for IPC, process management, synchronization, signaling, and telemetry.",
      "Engineered a blocking IPC mechanism using per-process kernel mailboxes, copyin/copyout, sleep/wakeup primitives, and spinlocks for safe concurrent communication.",
      "Implemented kernel-level mutexes, process signaling, and getppid across process tables, system-call dispatch, scheduling, and trap handling.",
      "Built dedicated user-space test utilities to validate concurrency, process lifecycle, IPC, and system telemetry.",
    ],
  },
  {
    id: "hectoclash",
    name: "HectoClash",
    category: "flagship",
    categoryLabel: "Real-Time Web · Flagship",
    summary:
      "Real-time multiplayer mental math arena built during Hackfest’25 at IIT (ISM) Dhanbad featuring live matchmaking, timed duels, and leaderboards.",
    link: "https://github.com/Pm3949/HectoClash",
    demo: "https://hectoclash-cuwf.onrender.com",
    tags: ["React.js", "Tailwind CSS", "Node.js", "Socket.io", "MongoDB", "JWT"],
    featured: true,
    highlights: [
      "Built within a 36-hour hackathon team at Hackfest’25, IIT (ISM) Dhanbad as a responsive full-stack web application.",
      "Engineered live matchmaking and game-state logic enabling time-based competitive Hectoc math challenges.",
      "Designed an interactive leaderboard, user profiles, and performance statistics to drive engagement.",
    ],
  },
  {
    id: "campus-event-management",
    name: "Campus Event Management",
    category: "fullstack",
    categoryLabel: "Full-Stack",
    summary:
      "Comprehensive university event platform streamlining event creation, digital ticketing, and attendee management with concurrent booking handling.",
    link: "https://github.com/Pm3949/Campus-Event-Management-and-Ticketing-System",
    demo: "https://campus-event-management-and-ticketi.vercel.app",
    tags: ["Full-Stack", "JavaScript", "MongoDB"],
    featured: false,
  },
  {
    id: "railrunner",
    name: "RailRunner",
    category: "fullstack",
    categoryLabel: "Full-Stack",
    summary:
      "Train ticket booking and search app integrating IRCTC APIs for real-time schedules, live seat availability, train status tracking, and Firebase auth.",
    link: "https://github.com/Pm3949/RailRunner",
    demo: "https://rail-runner-six.vercel.app",
    tags: ["JavaScript", "Firebase", "IRCTC API", "Vercel"],
    featured: false,
  },
  {
    id: "studymate",
    name: "StudyMate AI-Assistant",
    category: "systems",
    categoryLabel: "AI Systems",
    summary:
      "AI educational assistant architecting a RAG pipeline with modern LLMs for context-aware tutoring, dynamic document Q&A, and structured study workflows.",
    link: "https://github.com/Pm3949/StudyMate_AI-assistant",
    tags: ["AI / LLMs", "RAG", "Python", "System Architecture"],
    featured: false,
  },
  {
    id: "memory-matching-game",
    name: "Memory Matching Game",
    category: "other",
    categoryLabel: "Frontend",
    summary: "Browser-based card flip memory game with smooth transitions and a clean responsive layout.",
    link: "https://github.com/Pm3949/Memory-Matching-Game",
    demo: "https://memory-matching-game-eta.vercel.app/",
    tags: ["JavaScript", "CSS", "HTML"],
    featured: false,
  },
  {
    id: "weather-app",
    name: "Weather App",
    category: "other",
    categoryLabel: "Frontend",
    summary: "Live weather dashboard consuming public REST APIs for temperature, humidity, and condition icons.",
    link: "https://github.com/Pm3949/Weather-App",
    demo: "https://weather-app-zeta-blond-42.vercel.app/",
    tags: ["HTML", "JavaScript", "REST API"],
    featured: false,
  },
  {
    id: "water-solution",
    name: "Water Solution",
    category: "other",
    categoryLabel: "Web App",
    summary: "JavaScript platform for structured water resource data management and allocation workflows.",
    link: "https://github.com/Pm3949/Water-Soution",
    tags: ["JavaScript"],
    featured: false,
  },
  {
    id: "yap",
    name: "yap",
    category: "other",
    categoryLabel: "Real-Time Web",
    summary: "Modern real-time chat web application focused on low-friction communication and clean UX.",
    link: "https://github.com/Pm3949/yap",
    demo: "https://yap-tau-nine.vercel.app/",
    tags: ["TypeScript", "JavaScript"],
    featured: false,
  },
];

export const projectFilters = [
  { id: "all", label: "All" },
  { id: "flagship", label: "Flagship" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "systems", label: "Systems & AI" },
  { id: "other", label: "Utilities" },
];

export const achievements = [
  {
    metric: "AIR 8,485",
    context: "JEE Advanced 2022",
    description: "Secured All India Rank 8,485 among 1,50,000 candidates nationwide.",
  },
  {
    metric: "AIR 9,294",
    context: "JEE Mains 2022",
    description: "Secured All India Rank 9,294 among 12 million candidates in the JEE Mains 2022 examination.",
  },
  {
    metric: "Rank 1,328",
    context: "LeetCode Weekly 466",
    description: "Achieved a global rank of 1,328 among thousands of competitive programmers.",
  },
  {
    metric: "900+ Solved",
    context: "Algorithmic Problem Solving",
    description: "Consistent problem solving across LeetCode, Codeforces, and CodeChef.",
  },
];

export const coursework = [
  "Data Structures & Algorithms",
  "Object-Oriented Programming",
  "Operating Systems",
  "Probability & Statistics",
  "Database Management Systems",
];

export const technicalSkills = [
  {
    category: "Languages",
    skills: ["C++", "C", "Python", "JavaScript", "TypeScript", "SQL"],
  },
  {
    category: "Frontend",
    skills: ["React.js", "Next.js", "Tailwind CSS", "Vite", "Redux", "Zustand", "TanStack Query"],
  },
  {
    category: "Backend",
    skills: ["FastAPI", "Node.js", "Express.js", "REST APIs", "WebSockets", "Socket.io"],
  },
  {
    category: "AI / ML & Agents",
    skills: [
      "LangChain",
      "LangGraph",
      "CrewAI",
      "RAG",
      "Agentic AI",
      "Multi-Agent Systems",
      "Tool Calling",
      "Function Calling",
      "LLM Inference",
    ],
  },
  {
    category: "RAG & Retrieval",
    skills: [
      "pgvector",
      "Semantic Search",
      "HyDE",
      "Cross-Encoder Reranking",
      "Vector Databases",
      "Prompt Engineering",
    ],
  },
  {
    category: "Databases",
    skills: ["PostgreSQL", "MongoDB", "Supabase", "pgvector", "SQL"],
  },
  {
    category: "Auth & Security",
    skills: ["JWT", "OAuth 2.0", "OAuth PKCE", "RBAC", "Row Level Security (RLS)", "API Integration", "Webhooks"],
  },
  {
    category: "AI Infrastructure",
    skills: ["vLLM", "NVIDIA NIM", "Ollama", "OpenAI API", "Groq", "Google TTS", "Gemini API"],
  },
  {
    category: "Systems & Tools",
    skills: ["Linux", "xv6-riscv", "Git", "GitHub", "Postman", "Docker"],
  },
];

export const githubRepos = [
  { name: "BlinkBot", language: "JavaScript", stars: 0, description: "Enterprise multi-agent AI builder platform with FastAPI, LangGraph, and hybrid RAG." },
  { name: "G27_Project1_xv6CustomizeSystemCalls", language: "C", stars: 1, description: "Custom xv6-riscv kernel system calls for blocking IPC, mutexes, and signaling." },
  { name: "SubjectHub", language: "TypeScript", stars: 0, description: "Real-time academic collaboration platform with Next.js, Socket.IO, and RBAC." },
  { name: "HectoClash", language: "JavaScript", stars: 0, description: "Real-time multiplayer mental math arena built during Hackfest’25." },
  { name: "opensre", language: "Python", stars: 0, description: "Build your own AI SRE agents. The open source toolkit for the AI era." },
  { name: "Campus-Event-Management-and-Ticketing-System", language: "JavaScript", stars: 0, description: "University event creation, ticketing, and concurrent booking platform." },
  { name: "StudyMate_AI-assistant", language: "JavaScript", stars: 0, description: "RAG-powered AI tutoring and document Q&A assistant." },
  { name: "RailRunner", language: "HTML", stars: 0, description: "Train ticket search and live availability app with IRCTC APIs and Firebase." },
  { name: "Handwritten", language: "JavaScript", stars: 0 },
  { name: "the_cake_gallery", language: "TypeScript", stars: 0 },
  { name: "yap", language: "TypeScript", stars: 0, description: "Real-time chat web application." },
  { name: "Hooman_Labs_Manav", language: "TypeScript", stars: 0 },
  { name: "AcadMate", language: "JavaScript", stars: 0 },
  { name: "AcadMate_admin", language: "JavaScript", stars: 0 },
  { name: "recruiter", language: "JavaScript", stars: 0 },
  { name: "EY", language: "JavaScript", stars: 0 },
  { name: "EY-Techathon", language: "HTML", stars: 0 },
  { name: "Weather-App", language: "HTML", stars: 0, description: "Live weather dashboard using public REST APIs." },
  { name: "Memory-Matching-Game", language: "JavaScript", stars: 0, description: "Browser-based card matching game." },
  { name: "Water-Soution", language: "JavaScript", stars: 0, description: "Water resource data management platform." },
  { name: "manav_AI_CF", language: "", stars: 0 },
];

export const languageColors = {
  TypeScript: "#3178c6",
  JavaScript: "#b8860b",
  Python: "#3572a5",
  C: "#555555",
  HTML: "#c44d2a",
};
