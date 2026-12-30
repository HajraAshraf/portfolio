// All the text on the site lives in this file. Edit it here; no component needs to change.

export const profile = {
  name: "Hajra Ashraf",
  initials: "HA",
  role: "Software Engineer",
  headline: "I build reliable backend systems and the AI agents that run on them.",
  summary:
    "Software engineer working across Java and Spring Boot microservices, Python and FastAPI, and production AI: LLM agents, RAG pipelines and multi-tenant platforms.",
  location: "Delhi, India",
  relocation: "Open to relocation",
  status: "Open to opportunities",
  email: "hashraf2303@gmail.com",
  linkedin: "https://www.linkedin.com/in/hajra-ashraf/",
  github: "https://github.com/HajraAshraf",
  resume: "/Hajra_Ashraf_Resume.pdf",
  siteUrl: "https://hajraashraf.vercel.app",
};

export const currently = {
  title: "Software Developer",
  company: "E-Yantra Ventures",
  text: "Working on a multi-tenant, agentic AI sales-intelligence platform, and on an AI attendance tracker built in Java.",
};

export const highlights = [
  { value: "10x", label: "throughput gain from query fixes and two-level caching" },
  { value: "7", label: "Spring Boot microservices containerized and shipped" },
  { value: "0.96", label: "retrieval MRR on my voice agent's RAG eval" },
];

export const about = {
  paragraphs: [
    "I'm a backend engineer who has moved into AI. I started out building Java and Spring Boot microservices, event-driven systems on Kafka and well-tested REST APIs, and today I build LLM-powered products: retrieval-augmented generation, tool-calling agents and real-time voice AI.",
    "I care about the unglamorous parts that make AI products trustworthy: keeping business rules out of the model, logging every action an agent takes, measuring retrieval quality, and shipping things people can actually try.",
  ],
  personal:
    "When I'm not coding, I'm an avid reader, and expressing myself on paper is my thing: I write poetry and short pieces on whatever I feel deeply about.",
};

export type Job = {
  role: string;
  company: string;
  period: string;
  type?: string;
  intro?: string;
  groups: { title?: string; bullets: string[] }[];
  stack: string[];
};

export const experience: Job[] = [
  {
    role: "Software Developer",
    company: "E-Yantra Ventures Limited",
    period: "Aug 2026 – Present",
    intro:
      "Backend engineer working in Java and Python. On the core team building a **multi-tenant, agentic AI sales-intelligence platform** that answers CRM questions in chat and runs scheduled signals, monitors and reports. It launched in public beta in December 2026, with 410+ merged PRs, 700+ API endpoints and 5,000+ automated tests.",
    groups: [
      {
        title: "What I owned",
        bullets: [
          "**Strengthened multi-tenant security** with a 49-test cross-organization isolation suite spanning APIs, agent runs, MCP connectors, vector search, caches and background jobs, and **documented 9 isolation gaps**.",
          "**Designed an append-only audit log** covering agent tool calls, emails, authentication and configuration changes, with sensitive-data masking, organization-scoped query APIs and automated retention.",
          "**Event-driven CRM outcomes pipeline** on AWS SQS and PostgreSQL, coordinating workers with `SKIP LOCKED` row locking and run leases: weekly and monthly pipeline snapshots, deal-outcome tracking, a scorecard API and **CRM hygiene score v2**, all driven by data definitions so a new outcome needs no code change.",
          "**Value and ROI service:** measured usage, labelled time-saved estimates and observed outcomes such as revived deals, per organization and across organizations, with CSV export.",
          "**More reliable agent answers:** LLM quota, MCP connection and tool failures now surface as structured API errors instead of empty replies, and CRM answers end with per-stage deal totals computed from tool results, not model output.",
        ],
      },
      {
        title: "What the team built, where I contributed",
        bullets: [
          "**Agent runtime:** multi-step LangGraph agents, a LiteLLM gateway across OpenAI, Anthropic and Google models with fallbacks, and per-user MCP connections to CRMs such as HubSpot.",
          "**Event-driven workers:** a data-driven signals engine and monitor scheduler on AWS EventBridge, SQS and SNS with dead-letter queues, feeding alerts, digests and briefs.",
          "**Reporting and scoring:** CRM sync, an LLM report planner whose numbers all come from a metric catalogue, scheduled Excel and PDF delivery, and backtested win-probability and forecast models.",
          "**Security and operations:** per-tenant key encryption, PII masking, credit metering, alerting, backups with restore drills and deploy runbooks for launch.",
        ],
      },
      {
        title: "AI attendance tracker",
        bullets: [
          "Built an **AI-powered attendance tracker**, working on both the **Java backend** and the **deep-learning** side.",
          "Frames captured from entrance video go to a **deep-learning model that identifies each person entering**. The backend records their entry and exit times and **emails every employee their attendance**.",
        ],
      },
    ],
    stack: ["Java", "Python", "FastAPI", "PostgreSQL", "Redis", "LangGraph", "LiteLLM", "MCP", "Milvus", "AWS SQS/SNS", "Deep learning", "Computer vision"],
  },
  {
    role: "Software Engineer",
    company: "Amantya Technologies",
    period: "Jan 2025 – Aug 2026",
    groups: [
      {
        bullets: [
          "**Improved application throughput by up to 10x** by resolving N+1 queries in Spring Data JPA and Hibernate and adding **two-level caching**: Caffeine in-process inside each service and Redis shared across instances, with expiry and invalidation on writes.",
          "Built and maintained **Java 17 / Spring Boot microservices** for AI-driven applications, with service discovery and central routing through **Spring Cloud, Netflix Eureka and API Gateway**.",
          "Used **Apache Kafka** for event-driven communication between services, moving slow work off the request path so APIs respond immediately.",
          "**Containerized 7 Spring Boot microservices** with Docker, ran them on Kubernetes with Jenkins CI/CD, and hardened them with Resilience4j, HikariCP connection pooling and CompletableFuture-based async work.",
        ],
      },
    ],
    stack: ["Java 17", "Spring Boot", "Spring Cloud", "Kafka", "Redis", "Caffeine", "Hibernate", "Docker", "Kubernetes", "Jenkins"],
  },
  {
    role: "Backend Developer Intern",
    company: "TechPasture Solutions",
    period: "Mar 2024 – Dec 2024",
    type: "Internship",
    groups: [
      {
        bullets: [
          "Built **RESTful APIs** end to end: request validation, business logic, database operations, error handling and responses.",
          "Worked on database integration and CRUD workflows, and debugged and tested APIs to make the backend more reliable and easier to maintain.",
        ],
      },
    ],
    stack: ["Java", "REST APIs", "SQL", "API testing"],
  },
];

export type Project = {
  slug?: string;
  name: string;
  tagline: string;
  description: string;
  bullets?: string[];
  stack: string[];
  links?: { label: string; href: string }[];
};

export const featured = {
  slug: "meridian",
  name: "Meridian: AI Voice Support Agent",
  tagline: "A support line you talk to in the browser.",
  description:
    "A real-time voice agent that tracks your orders, answers from the store's policy PDFs, cancels orders and books returns, and remembers your earlier calls. The LLM never touches the database: it calls narrow, audited backend tools, and the backend decides what is allowed.",
  metrics: [
    { value: "91%", label: "right page ranked first" },
    { value: "100%", label: "right page in the top 4" },
    { value: "0.96", label: "MRR on a 23-question eval" },
  ],
  bullets: [
    "**Hybrid RAG:** pgvector embeddings plus Postgres full-text search, merged with reciprocal rank fusion. Off-topic questions are refused, not guessed.",
    "**Safe actions that move money:** the model can only ask to cancel or return. The backend checks the rules and computes the refund, the agent reads the change back, and only the caller's own spoken yes makes it happen.",
    "**Memory across calls:** a short summary is saved at hang-up, so the agent greets returning callers by name and picks up where they left off.",
    "**Built for production:** audit log of every tool call, Argon2 passwords, signed call passes, call limits and a retrieval regression test in CI.",
  ],
  stack: ["Python", "FastAPI", "LiveKit Agents", "Deepgram", "Gemma", "Cartesia", "Next.js", "TypeScript", "PostgreSQL", "pgvector", "Docker"],
  links: [
    { label: "Live demo", href: "https://meridian-voice-support.vercel.app" },
    { label: "GitHub", href: "https://github.com/HajraAshraf/voice-agent-project" },
  ],
};

export const projects: Project[] = [
  {
    name: "Secure Banking System",
    tagline: "Microservices banking backend",
    description:
      "Authentication, account and transaction services with 15+ REST APIs, JWT access and refresh tokens, and Kafka events between services.",
    bullets: ["Optimistic locking keeps balances consistent under concurrent transactions."],
    stack: ["Java", "Spring Boot", "Kafka", "MySQL", "JPA"],
  },
  {
    name: "Enterprise Knowledge Retrieval",
    tagline: "RAG question answering",
    description:
      "A retrieval-augmented generation pipeline: document preprocessing, chunking, embeddings, vector indexing and semantic retrieval for context-aware answers.",
    stack: ["Python", "LLMs", "Embeddings", "Vector search"],
  },
  {
    name: "Chronic Kidney Disease Prediction",
    tagline: "Clinical ML model",
    description:
      "Predicts chronic kidney disease from clinical data: cleaning and encoding, exploratory analysis, and Decision Tree and XGBoost models tuned with GridSearchCV.",
    stack: ["Python", "pandas", "scikit-learn", "XGBoost"],
    links: [{ label: "GitHub", href: "https://github.com/HajraAshraf/Kidney_disease_prediction" }],
  },
  {
    name: "Emotion Detection with CNN",
    tagline: "Computer vision",
    description: "A convolutional neural network that classifies facial expressions into emotions.",
    stack: ["Python", "CNN", "Deep learning"],
    links: [{ label: "GitHub", href: "https://github.com/HajraAshraf/Emotion-Detection-Using-CNN" }],
  },
  {
    name: "QuizApp",
    tagline: "Role-based quiz platform",
    description:
      "Create quizzes by role, add questions and answers, store the correct ones, and discuss in a built-in forum.",
    stack: ["Web app"],
    links: [{ label: "GitHub", href: "https://github.com/HajraAshraf/QuizApp" }],
  },
];

export const otherWork = [
  {
    name: "Classic Synchronization Problems",
    text: "Producer–consumer, readers–writers and dining philosophers with semaphores and locks.",
    href: "https://github.com/HajraAshraf/Synchronization-Problems",
  },
  {
    name: "Algorithms in Java",
    text: "Data structures and algorithm problems.",
    href: "https://github.com/HajraAshraf/algorithms",
  },
];

export const skills: { area: string; items: string[] }[] = [
  { area: "Languages", items: ["Java", "Python", "SQL", "TypeScript", "Bash"] },
  {
    area: "Backend",
    items: ["Spring Boot", "Spring MVC", "Spring WebFlux", "Spring Cloud", "Spring Data JPA", "Hibernate", "FastAPI", "SQLAlchemy", "Alembic", "Microservices", "REST APIs"],
  },
  {
    area: "AI and agents",
    items: ["LangGraph", "LLM agents", "LiteLLM", "LlamaIndex", "RAG", "MCP", "Tool calling", "Multi-LLM routing", "Prompt engineering", "Streaming responses", "LiveKit voice agents"],
  },
  { area: "Vector search", items: ["Milvus", "pgvector", "Embeddings", "Semantic search", "Hybrid search"] },
  { area: "Data and caching", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Caffeine", "Database design", "Query optimization", "Connection pooling"] },
  { area: "Distributed systems", items: ["Apache Kafka", "AWS SQS", "AWS SNS", "EventBridge", "Netflix Eureka", "API Gateway", "Resilience4j"] },
  { area: "Cloud and DevOps", items: ["AWS S3", "CodeBuild", "CodeDeploy", "Docker", "Kubernetes", "Jenkins", "Git", "GitHub", "Vercel"] },
  { area: "Testing and observability", items: ["JUnit", "Mockito", "Pytest", "OpenTelemetry", "Prometheus", "Grafana", "Logging"] },
  {
    area: "Core computer science",
    items: ["Data structures and algorithms", "OOP", "Collections Framework", "Multithreading", "Exception handling", "Java 8 features", "Stream API", "CompletableFuture"],
  },
];

export const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    school: "Department of Computer Science, University of Delhi",
    period: "2023 – 2025",
    score: "CGPA 8.0/10",
  },
  {
    degree: "B.Sc. (Hons.) Mathematics",
    school: "Jamia Millia Islamia",
    period: "2020 – 2023",
    score: "CGPA 8.9/10",
  },
  { degree: "Senior Secondary (Class XII)", school: "", period: "2020", score: "92%" },
  { degree: "Secondary (Class X)", school: "", period: "2018", score: "95.2%" },
];

export const leadership = [
  { role: "Placement Coordinator", org: "DUCS Placement Cell, University of Delhi" },
  { role: "Editor", org: "DUCS Coding Club, University of Delhi" },
];
