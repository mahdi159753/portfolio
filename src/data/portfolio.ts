export type Locale = "en" | "fr";

export interface SocialLink {
  name: string;
  url: string;
  handle: string;
  icon: "github" | "linkedin" | "mail";
}

export type SkillCategory = "Backend" | "Frontend" | "AI & Data" | "DevOps & DB";

export interface Skill {
  name: string;
  category: SkillCategory;
  level: number;
  accent: string;
  tagline: Record<Locale, string>;
}

export type ProjectCategory = "Full-Stack & AI" | "Full-Stack" | "Mobile & DevOps";

export interface Project {
  id: string;
  category: ProjectCategory;
  year: string;
  featured?: boolean;
  gradient: string;
  tags: string[];
  repoUrl: string;
  liveUrl?: string;
  title: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  description: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
  metrics: Array<{ label: Record<Locale, string>; value: string }>;
}

export interface TimelineItem {
  id: string;
  type: "experience" | "education";
  organization: string;
  location: string;
  stack: string[];
  role: Record<Locale, string>;
  period: Record<Locale, string>;
  summary: Record<Locale, string>;
  achievements: Record<Locale, string[]>;
}

export interface Certification {
  title: Record<Locale, string>;
  issuer: string;
  date: Record<Locale, string>;
}

export const SHARED_PROFILE = {
  firstName: "Mahdi",
  lastName: "Ben Souissi",
  fullName: "Mahdi Ben Souissi",
  initials: "MBS",
  email: "mahdibensuissi600@gmail.com",
  phone: "(+216) 99 274 537",
  cvFiles: {
    en: "/cv/CV_Mahdi_Ben_Souissi_EN.pdf",
    fr: "/cv/CV_Mahdi_Ben_Souissi_FR.pdf",
  },
  stats: {
    internships: "4",
    projectsShipped: "7+",
    certifications: "3",
  },
} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "GitHub",
    url: "https://github.com/mahdi159753",
    handle: "@mahdi159753",
    icon: "github",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/mahdi-ben-souissi",
    handle: "in/mahdi-ben-souissi",
    icon: "linkedin",
  },
  {
    name: "Email",
    url: `mailto:${SHARED_PROFILE.email}`,
    handle: SHARED_PROFILE.email,
    icon: "mail",
  },
];

export const SKILLS_DATA: Skill[] = [
  {
    name: "Spring Boot 3 & Java 17",
    category: "Backend",
    level: 94,
    accent: "from-emerald-400 to-green-500",
    tagline: {
      en: "REST APIs, JWT security, RBAC, WebSocket/STOMP & microservices",
      fr: "API REST, sécurité JWT, RBAC, WebSocket/STOMP & microservices",
    },
  },
  {
    name: "Node.js, FastAPI & Symfony",
    category: "Backend",
    level: 88,
    accent: "from-lime-400 to-emerald-500",
    tagline: {
      en: "Python AI microservices, Express APIs & Symfony web backends",
      fr: "Microservices IA Python, API Express & backends Symfony",
    },
  },
  {
    name: "Angular 17 & TypeScript",
    category: "Frontend",
    level: 93,
    accent: "from-rose-400 to-pink-600",
    tagline: {
      en: "Real-time Industry 4.0 dashboards, Chart.js & Keycloak SSO",
      fr: "Tableaux de bord Industrie 4.0 temps réel, Chart.js & Keycloak SSO",
    },
  },
  {
    name: "Next.js, React & Flutter",
    category: "Frontend",
    level: 90,
    accent: "from-cyan-400 to-blue-500",
    tagline: {
      en: "SSR/App Router apps, responsive UIs & cross-platform mobile",
      fr: "Applications SSR/App Router, UI réactives & mobile cross-platform",
    },
  },
  {
    name: "LLM, RAG & Groq API",
    category: "AI & Data",
    level: 90,
    accent: "from-fuchsia-400 to-violet-600",
    tagline: {
      en: "Llama 3.3 70B copilots, pgvector retrieval & maintenance assistants",
      fr: "Copilotes Llama 3.3 70B, recherche pgvector & assistants RAG",
    },
  },
  {
    name: "Machine Learning & NLP",
    category: "AI & Data",
    level: 87,
    accent: "from-violet-400 to-indigo-500",
    tagline: {
      en: "Scikit-learn (RandomForest), anomaly detection & TF-IDF diagnosis",
      fr: "Scikit-learn (RandomForest), détection d'anomalies & diagnostic TF-IDF",
    },
  },
  {
    name: "Docker & Kubernetes",
    category: "DevOps & DB",
    level: 86,
    accent: "from-sky-400 to-cyan-500",
    tagline: {
      en: "Containerized distributed architectures & cluster orchestration",
      fr: "Architectures distribuées conteneurisées & orchestration de clusters",
    },
  },
  {
    name: "Jenkins CI/CD & Security",
    category: "DevOps & DB",
    level: 85,
    accent: "from-amber-400 to-orange-500",
    tagline: {
      en: "Automated pipelines, JWT, Keycloak (SSO/RBAC) & unit testing",
      fr: "Pipelines automatisés, JWT, Keycloak (SSO/RBAC) & tests unitaires",
    },
  },
  {
    name: "PostgreSQL, MySQL & Firebase",
    category: "DevOps & DB",
    level: 88,
    accent: "from-teal-400 to-emerald-500",
    tagline: {
      en: "Relational schema design, pgvector embeddings & real-time push",
      fr: "Modélisation relationnelle, vecteurs pgvector & temps réel Firebase",
    },
  },
];

export const PROJECTS_DATA: Project[] = [
  {
    id: "industry4-sagemcom",
    category: "Full-Stack & AI",
    year: "2026",
    featured: true,
    gradient: "from-fuchsia-600/35 via-violet-600/25 to-cyan-500/30",
    tags: ["Spring Boot 3", "Angular 17", "FastAPI", "Llama 3.3", "Docker", "Kubernetes"],
    repoUrl: "https://github.com/mahdi159753",
    title: {
      en: "Industry 4.0 Production & AI Platform",
      fr: "Plateforme Industrie 4.0 & IA Prédictive",
    },
    subtitle: {
      en: "Distributed monitoring, OEE dashboards & LLM copilot (Sagemcom PFE)",
      fr: "Supervision distribuée, tableaux de bord TRG/OEE & copilote IA (PFE Sagemcom)",
    },
    description: {
      en: "Intelligent production management and monitoring platform built on a distributed architecture combining Spring Boot 3, Angular 17 real-time dashboards, and a Python FastAPI predictive AI suite.",
      fr: "Plateforme intelligente de gestion et de suivi de production en architecture distribuée combinant Spring Boot 3, tableaux de bord Angular 17 temps réel et agents IA prédictifs Python FastAPI.",
    },
    highlights: {
      en: [
        "Secured REST APIs with JWT across 4 roles and streamed live updates via WebSocket/STOMP.",
        "Built Angular 17 + Chart.js dashboards for real-time OEE tracking.",
        "Trained RandomForest failure prediction, TF-IDF NLP diagnosis, and a Llama 3.3 70B copilot via Groq API.",
        "Containerized and orchestrated with Docker, Kubernetes, PostgreSQL, and Jenkins CI/CD.",
      ],
      fr: [
        "API REST sécurisées par JWT avec 4 rôles et flux temps réel via WebSocket/STOMP.",
        "Tableaux de bord Angular 17 + Chart.js pour le suivi du TRG/OEE en temps réel.",
        "Agent prédictif RandomForest, diagnostic NLP (TF-IDF) et copilote Llama 3.3 70B via l'API Groq.",
        "Conteneurisation Docker, orchestration Kubernetes, PostgreSQL et pipelines CI/CD Jenkins.",
      ],
    },
    metrics: [
      { label: { en: "Security", fr: "Sécurité" }, value: "4 Roles" },
      { label: { en: "Copilot", fr: "Copilote" }, value: "Llama 3.3" },
      { label: { en: "Streaming", fr: "Temps réel" }, value: "STOMP" },
    ],
  },
  {
    id: "vetcare-platform",
    category: "Full-Stack & AI",
    year: "2026",
    featured: true,
    gradient: "from-cyan-500/35 via-blue-600/25 to-indigo-600/30",
    tags: ["Next.js", "React", "Node.js", "PostgreSQL", "pgvector", "Groq", "RAG"],
    repoUrl: "https://github.com/mahdi159753",
    title: {
      en: "VetCare Platform",
      fr: "VetCare Platform",
    },
    subtitle: {
      en: "Veterinary clinic booking & emergency first-aid RAG assistant",
      fr: "Prise de rendez-vous vétérinaire & assistant IA (RAG) d'urgence",
    },
    description: {
      en: "Full-stack veterinary clinic appointment booking platform integrated with a Groq-powered RAG assistant stored in PostgreSQL/pgvector to guide owners through emergency first aid.",
      fr: "Plateforme complète de prise de rendez-vous pour clinique vétérinaire intégrant un assistant IA (RAG) propulsé par Groq et pgvector pour les premiers secours d'urgence.",
    },
    highlights: {
      en: [
        "Built responsive booking flows and clinic management in Next.js, React, and Node.js.",
        "Indexed veterinary first-aid protocols using PostgreSQL + pgvector semantic search.",
        "Connected Groq LLM inference for fast, grounded emergency guidance.",
      ],
      fr: [
        "Parcours de prise de rendez-vous réactif développé avec Next.js, React et Node.js.",
        "Indexation sémantique des protocoles de premiers secours via PostgreSQL / pgvector.",
        "Réponses d'urgence contextualisées et rapides grâce à l'API Groq.",
      ],
    },
    metrics: [
      { label: { en: "Vector DB", fr: "Base Vectorielle" }, value: "pgvector" },
      { label: { en: "Inference", fr: "Inférence" }, value: "Groq" },
      { label: { en: "Stack", fr: "Stack" }, value: "Next + Node" },
    ],
  },
  {
    id: "coachhub",
    category: "Full-Stack & AI",
    year: "2025",
    gradient: "from-emerald-500/30 via-teal-600/25 to-cyan-600/30",
    tags: ["Next.js", "Spring Boot", "PostgreSQL", "AI Agent"],
    repoUrl: "https://github.com/mahdi159753",
    title: {
      en: "CoachHub",
      fr: "CoachHub",
    },
    subtitle: {
      en: "Gym coaching platform with personalized AI workout & nutrition agent",
      fr: "Gestion de coaching sportif avec agent IA exercices & nutrition",
    },
    description: {
      en: "Web platform enabling gym coaches to manage members and training programs, enhanced with an AI agent recommending tailored exercises and nutrition plans based on member profiles and goals.",
      fr: "Plateforme web permettant aux coachs de salle de sport de gérer membres et programmes, dotée d'un agent IA recommandant exercices et nutrition adaptés aux objectifs.",
    },
    highlights: {
      en: [
        "Designed Next.js frontend coupled with a Spring Boot & PostgreSQL backend.",
        "Built personalized workout & nutrition recommendation workflows via AI agent.",
        "Structured member progress tracking and program assignment.",
      ],
      fr: [
        "Frontend Next.js couplé à une API Spring Boot et PostgreSQL.",
        "Recommandations personnalisées d'exercices et de nutrition par agent IA.",
        "Suivi structuré des membres et planification des entraînements.",
      ],
    },
    metrics: [
      { label: { en: "Frontend", fr: "Frontend" }, value: "Next.js" },
      { label: { en: "Backend", fr: "Backend" }, value: "Spring Boot" },
      { label: { en: "Agent", fr: "Agent" }, value: "Fitness AI" },
    ],
  },
  {
    id: "job-portal",
    category: "Full-Stack & AI",
    year: "2025",
    gradient: "from-amber-500/30 via-rose-500/25 to-fuchsia-600/30",
    tags: ["Spring Boot", "Angular", "RAG", "LLM"],
    repoUrl: "https://github.com/mahdi159753",
    title: {
      en: "AI Job Portal",
      fr: "Portail d'emploi IA",
    },
    subtitle: {
      en: "Recruitment platform with RAG + LLM candidate-to-job matching",
      fr: "Plateforme de recrutement avec matching candidat-offre par RAG + LLM",
    },
    description: {
      en: "Connects job seekers and employers with dedicated dashboards, job posting, application workflows, filtered search, admin moderation, and a RAG + LLM matching agent.",
      fr: "Mise en relation candidats et recruteurs : tableaux de bord, publication d'offres, workflow de candidature, recherche filtrée, espace admin et agent IA (RAG + LLM).",
    },
    highlights: {
      en: [
        "Built multi-role dashboards for candidates, recruiters, and administrators.",
        "Implemented intelligent RAG + LLM matching between candidate profiles and open roles.",
        "Developed filtered search and end-to-end application status tracking.",
      ],
      fr: [
        "Tableaux de bord multi-rôles pour candidats, recruteurs et administrateurs.",
        "Agent IA (RAG + LLM) mettant en correspondance profils et offres d'emploi.",
        "Recherche multicritères et suivi complet des candidatures.",
      ],
    },
    metrics: [
      { label: { en: "Matching", fr: "Matching" }, value: "RAG + LLM" },
      { label: { en: "Roles", fr: "Espaces" }, value: "3 Portals" },
      { label: { en: "Core", fr: "Socle" }, value: "Angular/Java" },
    ],
  },
  {
    id: "lms-platform",
    category: "Full-Stack",
    year: "2025",
    gradient: "from-violet-500/35 via-purple-600/25 to-blue-600/30",
    tags: ["Spring Boot", "Angular", "Docker"],
    repoUrl: "https://github.com/mahdi159753",
    title: {
      en: "Learning Management System",
      fr: "Plateforme LMS",
    },
    subtitle: {
      en: "Courses, quizzes, assignments & student progress tracking",
      fr: "Gestion des cours, quiz, devoirs et suivi de progression",
    },
    description: {
      en: "Complete e-learning platform built with Spring Boot, Angular, and Docker covering course and student management, auth/RBAC, quizzes, assignments, and progress analytics.",
      fr: "Plateforme complète de gestion des cours et des étudiants avec authentification et autorisation, quiz, devoirs et suivi de progression, conteneurisée sous Docker.",
    },
    highlights: {
      en: [
        "Implemented secure role-based access for instructors and students.",
        "Built interactive quiz, assignment submission, and progress tracking modules.",
        "Containerized frontend and backend services using Docker.",
      ],
      fr: [
        "Authentification et gestion fine des autorisations enseignants / étudiants.",
        "Modules interactifs de quiz, remise de devoirs et suivi de progression.",
        "Conteneurisation complète des services avec Docker.",
      ],
    },
    metrics: [
      { label: { en: "Stack", fr: "Stack" }, value: "Spring/NG" },
      { label: { en: "Deploy", fr: "Déploiement" }, value: "Docker" },
      { label: { en: "Modules", fr: "Modules" }, value: "Quiz & LMS" },
    ],
  },
  {
    id: "ecommerce-symfony",
    category: "Full-Stack",
    year: "2024",
    gradient: "from-pink-500/30 via-fuchsia-600/25 to-violet-600/30",
    tags: ["Symfony", "MySQL", "Full-Stack"],
    repoUrl: "https://github.com/mahdi159753",
    title: {
      en: "E-Commerce Website",
      fr: "Site E-Commerce",
    },
    subtitle: {
      en: "Product catalog, cart, order workflow, accounts & payment",
      fr: "Catalogue produits, panier, commandes, comptes clients et paiement",
    },
    description: {
      en: "Full-featured online store built with Symfony and MySQL supporting catalog browsing, shopping cart management, customer accounts, orders, and checkout payment.",
      fr: "Boutique en ligne complète développée avec Symfony et MySQL incluant catalogue produits, panier, gestion des commandes, comptes clients et paiement.",
    },
    highlights: {
      en: [
        "Modeled relational catalog, inventory, cart, and order entities in MySQL.",
        "Implemented customer authentication, order history, and checkout flow.",
      ],
      fr: [
        "Modélisation relationnelle du catalogue, panier et commandes sous MySQL.",
        "Gestion des comptes clients, historique des commandes et tunnel de paiement.",
      ],
    },
    metrics: [
      { label: { en: "Framework", fr: "Framework" }, value: "Symfony" },
      { label: { en: "Database", fr: "Base" }, value: "MySQL" },
      { label: { en: "Checkout", fr: "Paiement" }, value: "End-to-End" },
    ],
  },
  {
    id: "elearning-flutter-devops",
    category: "Mobile & DevOps",
    year: "2025",
    gradient: "from-sky-500/35 via-indigo-500/25 to-emerald-500/30",
    tags: ["Flutter", "Firebase", "Jenkins", "Docker", "Kubernetes"],
    repoUrl: "https://github.com/mahdi159753",
    title: {
      en: "E-Learning Mobile App & DevOps Pipeline",
      fr: "App Mobile E-Learning & Pipeline DevOps",
    },
    subtitle: {
      en: "Cross-platform Flutter app + automated Jenkins/K8s delivery",
      fr: "Application Flutter temps réel + chaîne CI/CD Jenkins & Kubernetes",
    },
    description: {
      en: "Cross-platform mobile learning app built with Flutter and Firebase real-time push notifications, paired with production-grade CI/CD pipelines using Jenkins, Docker, and Kubernetes.",
      fr: "Application mobile e-learning cross-platform Flutter avec notifications push Firebase en temps réel, accompagnée de pipelines CI/CD automatisés sous Jenkins, Docker et Kubernetes.",
    },
    highlights: {
      en: [
        "Delivered cross-platform iOS/Android learning UX with real-time Firebase push notifications.",
        "Automated build, test, containerization, and rolling Kubernetes deployments via Jenkins.",
      ],
      fr: [
        "Expérience mobile cross-platform avec notifications push Firebase en temps réel.",
        "Automatisation build, conteneurisation Docker et orchestration Kubernetes via Jenkins.",
      ],
    },
    metrics: [
      { label: { en: "Mobile", fr: "Mobile" }, value: "Flutter" },
      { label: { en: "Push", fr: "Notifs" }, value: "Firebase" },
      { label: { en: "CI/CD", fr: "CI/CD" }, value: "Jenkins/K8s" },
    ],
  },
];

export const TIMELINE_DATA: TimelineItem[] = [
  {
    id: "exp-sagemcom",
    type: "experience",
    organization: "Sagemcom",
    location: "Ezzahra, Ben Arous",
    stack: ["Spring Boot 3", "Angular 17", "FastAPI", "Llama 3.3", "Docker", "Kubernetes", "Jenkins"],
    role: {
      en: "Full Stack & AI Engineer – Final-Year Internship (PFE)",
      fr: "Ingénieur Full Stack & IA – Stage PFE",
    },
    period: {
      en: "Feb 2026 – Aug 2026",
      fr: "Fév. 2026 – Août 2026",
    },
    summary: {
      en: "Designed an intelligent production management and monitoring platform (Industry 4.0) on a distributed architecture.",
      fr: "Conception d'une plateforme intelligente de gestion et de suivi de production (Industrie 4.0) en architecture distribuée.",
    },
    achievements: {
      en: [
        "Backend: Spring Boot 3 (Java 17), REST APIs, JWT security with 4 roles, real-time updates via WebSocket/STOMP.",
        "Frontend: Angular 17 application with Chart.js dashboards for real-time OEE tracking.",
        "AI: Python (FastAPI) predictive agent (RandomForest), NLP diagnosis (TF-IDF), and Llama 3.3 70B copilot via Groq API.",
        "DevOps: Docker containerization, Kubernetes orchestration, PostgreSQL, Jenkins CI/CD pipelines.",
      ],
      fr: [
        "Backend : Spring Boot 3 (Java 17), API REST, sécurité JWT avec 4 rôles, temps réel via WebSocket/STOMP.",
        "Frontend : application Angular 17 avec tableaux de bord Chart.js pour le suivi du TRG/OEE en temps réel.",
        "IA : agent prédictif Python (FastAPI, RandomForest), diagnostic NLP (TF-IDF) et copilote Llama 3.3 70B via l'API Groq.",
        "DevOps : conteneurisation Docker, orchestration Kubernetes, PostgreSQL, pipelines CI/CD Jenkins.",
      ],
    },
  },
  {
    id: "exp-enova",
    type: "experience",
    organization: "ENOVA Robotics",
    location: "Sousse",
    stack: ["Machine Learning", "LLM", "RAG", "Robotics", "Python"],
    role: {
      en: "AI Agent Developer, Robotics – Internship",
      fr: "Développeur Agent IA Robotique – Stage",
    },
    period: {
      en: "Jul 2025 – Sep 2025",
      fr: "Juil. 2025 – Sep. 2025",
    },
    summary: {
      en: "Built a real-time Machine Learning anomaly detection agent and LLM + RAG maintenance assistant for industrial robots.",
      fr: "Conception d'un agent IA de détection d'anomalies en temps réel (Machine Learning) et assistant LLM + RAG pour des robots industriels.",
    },
    achievements: {
      en: [
        "Detected battery status anomalies and software faults in real time on industrial robots.",
        "Added an LLM + RAG layer explaining failures and suggesting fixes from maintenance documentation.",
        "Integrated the agent directly into the robots' hardware environment.",
      ],
      fr: [
        "Détection en temps réel de l'état de la batterie et des défaillances logicielles sur robots industriels.",
        "Ajout d'une couche LLM + RAG expliquant les pannes et proposant des correctifs depuis la documentation de maintenance.",
        "Intégration de l'agent dans l'environnement matériel des robots.",
      ],
    },
  },
  {
    id: "exp-britech",
    type: "experience",
    organization: "BRITECH",
    location: "Tunis",
    stack: ["Angular", "Spring Boot", "Keycloak", "SSO / RBAC", "Agile/Scrum"],
    role: {
      en: "Full Stack Developer – Internship",
      fr: "Développeur Full Stack – Stage",
    },
    period: {
      en: "Jul 2024 – Sep 2024",
      fr: "Juil. 2024 – Sep. 2024",
    },
    summary: {
      en: "Developed an Angular / Spring Boot web application following Agile/Scrum with centralized Keycloak authentication.",
      fr: "Développement d'une application web Angular / Spring Boot en méthodologie Agile/Scrum avec authentification centralisée Keycloak.",
    },
    achievements: {
      en: [
        "Integrated Keycloak for centralized Single Sign-On (SSO) and role-based access control (RBAC).",
        "Wrote unit tests to ensure code quality and reliability.",
      ],
      fr: [
        "Intégration de Keycloak : authentification centralisée (SSO) et gestion des accès (RBAC).",
        "Rédaction de tests unitaires pour garantir la qualité et la fiabilité du code.",
      ],
    },
  },
  {
    id: "exp-snit",
    type: "experience",
    organization: "SNIT",
    location: "Tunis",
    stack: ["Networking", "Infrastructure", "Architecture"],
    role: {
      en: "IT Network Architecture – Internship",
      fr: "Architecture Réseau IT – Stage",
    },
    period: {
      en: "Jul 2022 – Aug 2022",
      fr: "Juil. 2022 – Août 2022",
    },
    summary: {
      en: "Analyzed and maintained the network infrastructure; studied and designed the internal network architecture.",
      fr: "Analyse et maintenance de l'infrastructure réseau ; étude et conception de l'architecture du réseau interne.",
    },
    achievements: {
      en: [
        "Audited existing network topology and supported infrastructure maintenance.",
        "Contributed to internal network architecture design.",
      ],
      fr: [
        "Analyse et maintenance de l'infrastructure réseau existante.",
        "Étude et conception de l'architecture du réseau interne.",
      ],
    },
  },
  {
    id: "edu-esprit",
    type: "education",
    organization: "ESPRIT",
    location: "Tunis",
    stack: ["Software Architecture", "Distributed Systems", "Full Stack", "AI"],
    role: {
      en: "National Engineering Degree in Computer Science (Software Architecture)",
      fr: "Diplôme National d'Ingénieur en Génie Informatique (Architecture Logicielle)",
    },
    period: {
      en: "2021 – 2026",
      fr: "2021 – 2026",
    },
    summary: {
      en: "Engineering track specializing in Software Architecture, distributed systems, enterprise full-stack development, and applied AI.",
      fr: "Formation d'ingénieur spécialisée en Architecture Logicielle, systèmes distribués, développement Full Stack et IA appliquée.",
    },
    achievements: {
      en: [
        "Specialized in Software Architecture with hands-on industrial PFE in Industry 4.0.",
        "Earned AWS Academy Cloud Foundations, Cisco CCNA, and Hedera Hashgraph certifications.",
      ],
      fr: [
        "Spécialisation Architecture Logicielle avec PFE industriel en Industrie 4.0.",
        "Certifications complémentaires AWS Academy Cloud Foundations, Cisco CCNA et Hedera Hashgraph.",
      ],
    },
  },
];

export const CERTIFICATIONS_DATA: Certification[] = [
  {
    title: {
      en: "AWS Academy Graduate – Cloud Foundations (20h badge)",
      fr: "AWS Academy Graduate – Cloud Foundations (badge 20 h)",
    },
    issuer: "Amazon Web Services",
    date: { en: "Nov 2025", fr: "Nov. 2025" },
  },
  {
    title: {
      en: "Cisco CCNA: Switching, Routing, and Wireless Essentials",
      fr: "Cisco CCNA : Switching, Routing and Wireless Essentials",
    },
    issuer: "Cisco Networking Academy",
    date: { en: "Sep 2024", fr: "Sept. 2024" },
  },
  {
    title: {
      en: "Hashgraph Developer Course",
      fr: "Hashgraph Developer Course",
    },
    issuer: "The Hashgraph Association (Hedera)",
    date: { en: "Nov 2025", fr: "Nov. 2025" },
  },
];

export const UI_COPY: Record<
  Locale,
  {
    nav: {
      about: string;
      skills: string;
      projects: string;
      journey: string;
      contact: string;
      resume: string;
      hireMe: string;
    };
    hero: {
      role: string;
      availability: string;
      location: string;
      headlinePrefix: string;
      headlineGradient: string;
      headlineSuffix: string;
      tagline: string;
      exploreProjects: string;
      letsTalk: string;
      downloadCv: string;
      previewCv: string;
      statsLabels: { internships: string; projects: string; certs: string };
      badges: [string, string];
    };
    about: {
      eyebrow: string;
      title: string;
      highlight: string;
      description: string;
      paragraphs: string[];
      certsTitle: string;
      languagesTitle: string;
      languages: Array<{ name: string; level: string }>;
      pillars: Array<{ title: string; description: string }>;
    };
    skills: {
      eyebrow: string;
      title: string;
      highlight: string;
      description: string;
      allLabel: string;
    };
    projects: {
      eyebrow: string;
      title: string;
      highlight: string;
      description: string;
      allLabel: string;
      featured: string;
      caseStudy: string;
      highlightsTitle: string;
      sourceCode: string;
    };
    experience: {
      eyebrow: string;
      title: string;
      highlight: string;
      description: string;
      filters: { all: string; experience: string; education: string };
    };
    contact: {
      eyebrow: string;
      title: string;
      highlight: string;
      description: string;
      channelsTitle: string;
      channelsSubtitle: string;
      emailLabel: string;
      phoneLabel: string;
      copy: string;
      copied: string;
      form: {
        name: string;
        namePlaceholder: string;
        email: string;
        subject: string;
        subjectPlaceholder: string;
        message: string;
        messagePlaceholder: string;
        submit: string;
        error: string;
        readyTitle: string;
        readyBody: string;
        sendEmailApp: string;
        writeAnother: string;
      };
    };
    resumeModal: {
      eyebrow: string;
      downloadPdf: string;
      printPdf: string;
      profileTitle: string;
      experienceTitle: string;
      projectsTitle: string;
      skillsTitle: string;
      certsTitle: string;
      languagesTitle: string;
    };
    footer: {
      builtWith: string;
    };
  }
> = {
  en: {
    nav: {
      about: "About",
      skills: "Skills",
      projects: "Projects",
      journey: "Journey",
      contact: "Contact",
      resume: "CV / Resume",
      hireMe: "Hire Me",
    },
    hero: {
      role: "Full Stack Software Engineer (Java / Angular) & AI",
      availability: "Available immediately (Tunisia or remote)",
      location: "Ben Arous, Tunisia",
      headlinePrefix: "Engineering",
      headlineGradient: "Full Stack & AI",
      headlineSuffix: "systems.",
      tagline:
        "Software engineer graduated from ESPRIT (Software Architecture track), specialized in Spring Boot, Angular, Next.js, applied AI (ML, LLM, RAG), and DevOps (Docker, Kubernetes, Jenkins).",
      exploreProjects: "Explore Projects",
      letsTalk: "Let's Talk",
      downloadCv: "Download CV (EN)",
      previewCv: "Preview CV",
      statsLabels: {
        internships: "Internships",
        projects: "Projects",
        certs: "Certifications",
      },
      badges: ["Spring Boot & Angular", "LLM / RAG & DevOps"],
    },
    about: {
      eyebrow: "About Me",
      title: "Distributed architectures meet",
      highlight: "applied AI",
      description:
        "From Industry 4.0 production monitoring to autonomous robotics anomaly detection.",
      paragraphs: [
        "Software engineer graduated from ESPRIT (Software Architecture track), specialized in Full Stack development (Spring Boot, Angular, Node.js, Next.js), applied AI (ML, LLM, RAG) and DevOps (Docker, Kubernetes, Jenkins).",
        "I have designed distributed architectures, predictive AI agents, and LLM/RAG assistants for real industrial use cases across Sagemcom, ENOVA Robotics, and BRITECH. Available immediately for on-site roles in Tunisia or remote work.",
      ],
      certsTitle: "Certifications & Training",
      languagesTitle: "Languages",
      languages: [
        { name: "Arabic", level: "Native" },
        { name: "French", level: "B2" },
        { name: "English", level: "B2" },
      ],
      pillars: [
        {
          title: "Distributed Full Stack",
          description:
            "Spring Boot 3 (Java 17), Angular 17, Next.js, WebSocket/STOMP & scalable REST APIs.",
        },
        {
          title: "Applied AI & RAG",
          description:
            "Predictive RandomForest models, TF-IDF NLP, Llama 3.3 copilots & pgvector RAG agents.",
        },
        {
          title: "Security & Auth",
          description:
            "Stateless JWT with multi-role guards, Keycloak SSO (RBAC), and unit testing.",
        },
        {
          title: "Cloud & DevOps",
          description:
            "Docker containers, Kubernetes orchestration, Jenkins CI/CD & AWS Cloud Foundations.",
        },
      ],
    },
    skills: {
      eyebrow: "Technical Skills",
      title: "Full-stack & AI",
      highlight: "toolkit",
      description:
        "Production-tested technologies spanning backend microservices, reactive frontends, LLM/RAG pipelines, and DevOps.",
      allLabel: "All",
    },
    projects: {
      eyebrow: "Projects",
      title: "Systems built with",
      highlight: "real-world impact",
      description:
        "Click any project card to explore architectural highlights, stack choices, and metrics.",
      allLabel: "All",
      featured: "Featured",
      caseStudy: "View Details",
      highlightsTitle: "Key Highlights",
      sourceCode: "GitHub Profile",
    },
    experience: {
      eyebrow: "Experience & Education",
      title: "Engineering",
      highlight: "journey",
      description:
        "Industrial internships in Industry 4.0, robotics AI, enterprise web apps, and Software Architecture at ESPRIT.",
      filters: {
        all: "All",
        experience: "Experience",
        education: "Education",
      },
    },
    contact: {
      eyebrow: "Contact",
      title: "Available immediately",
      highlight: "for your team",
      description:
        "Open to on-site opportunities in Tunisia or remote Full Stack / AI engineering roles.",
      channelsTitle: "Direct contact",
      channelsSubtitle:
        "Copy my email or phone in one click, or connect via LinkedIn and GitHub.",
      emailLabel: "Email",
      phoneLabel: "Phone",
      copy: "Copy",
      copied: "Copied",
      form: {
        name: "Your Name",
        namePlaceholder: "Recruiter / Tech Lead",
        email: "Email Address",
        subject: "Subject",
        subjectPlaceholder: "Full Stack / AI Engineer Opportunity",
        message: "Message",
        messagePlaceholder: "Share details about the role, team, or project...",
        submit: "Prepare Message",
        error: "Please fill in your name, email, and message.",
        readyTitle: "Message ready to send!",
        readyBody:
          "Click below to open your email app pre-filled with your message for Mahdi.",
        sendEmailApp: "Send via Email App",
        writeAnother: "Write Another",
      },
    },
    resumeModal: {
      eyebrow: "CV Preview (English)",
      downloadPdf: "Download Official PDF",
      printPdf: "Print",
      profileTitle: "Profile",
      experienceTitle: "Professional Experience & Education",
      projectsTitle: "Selected Projects",
      skillsTitle: "Technical Skills",
      certsTitle: "Certifications",
      languagesTitle: "Languages",
    },
    footer: {
      builtWith: "Built with Next.js & Tailwind CSS.",
    },
  },
  fr: {
    nav: {
      about: "À propos",
      skills: "Compétences",
      projects: "Projets",
      journey: "Parcours",
      contact: "Contact",
      resume: "CV",
      hireMe: "Me contacter",
    },
    hero: {
      role: "Ingénieur Logiciel Full Stack (Java / Angular) & IA",
      availability: "Disponible immédiatement (Tunisie ou remote)",
      location: "Ben Arous, Tunisie",
      headlinePrefix: "Concevoir des systèmes",
      headlineGradient: "Full Stack & IA",
      headlineSuffix: "robustes.",
      tagline:
        "Ingénieur en informatique diplômé d’ESPRIT (Architecture Logicielle), spécialisé en Spring Boot, Angular, Next.js, IA appliquée (ML, LLM, RAG) et DevOps (Docker, Kubernetes, Jenkins).",
      exploreProjects: "Voir les projets",
      letsTalk: "Discutons-en",
      downloadCv: "Télécharger CV (FR)",
      previewCv: "Aperçu CV",
      statsLabels: {
        internships: "Stages",
        projects: "Projets",
        certs: "Certifications",
      },
      badges: ["Spring Boot & Angular", "LLM / RAG & DevOps"],
    },
    about: {
      eyebrow: "À propos",
      title: "Architectures distribuées &",
      highlight: "IA appliquée",
      description:
        "De la supervision industrielle 4.0 à la détection d'anomalies sur robots autonomes.",
      paragraphs: [
        "Ingénieur en informatique diplômé d’ESPRIT (spécialité Architecture Logicielle), spécialisé en développement Full Stack (Spring Boot, Angular, Node.js, Next.js), en intelligence artificielle appliquée (ML, LLM, RAG) et en DevOps (Docker, Kubernetes, Jenkins).",
        "J’ai conçu des architectures distribuées, des agents IA prédictifs et des assistants LLM/RAG pour l’industrie chez Sagemcom, ENOVA Robotics et BRITECH. Disponible immédiatement pour un poste en Tunisie ou en télétravail.",
      ],
      certsTitle: "Certifications & Formations",
      languagesTitle: "Langues",
      languages: [
        { name: "Arabe", level: "Langue maternelle" },
        { name: "Français", level: "B2" },
        { name: "Anglais", level: "B2" },
      ],
      pillars: [
        {
          title: "Full Stack Distribué",
          description:
            "Spring Boot 3 (Java 17), Angular 17, Next.js, WebSocket/STOMP & API REST.",
        },
        {
          title: "IA Appliquée & RAG",
          description:
            "Modèles prédictifs RandomForest, NLP TF-IDF, copilotes Llama 3.3 & RAG pgvector.",
        },
        {
          title: "Sécurité & Auth",
          description:
            "JWT multi-rôles, authentification centralisée Keycloak (SSO / RBAC) & tests unitaires.",
        },
        {
          title: "Cloud & DevOps",
          description:
            "Conteneurs Docker, orchestration Kubernetes, pipelines Jenkins & AWS Cloud Foundations.",
        },
      ],
    },
    skills: {
      eyebrow: "Compétences Techniques",
      title: "Maîtrise",
      highlight: "Full Stack & IA",
      description:
        "Technologies éprouvées en environnement industriel : microservices backend, interfaces réactives, pipelines LLM/RAG et DevOps.",
      allLabel: "Tout",
    },
    projects: {
      eyebrow: "Projets",
      title: "Des réalisations à",
      highlight: "impact concret",
      description:
        "Cliquez sur un projet pour consulter les points clés d'architecture et la stack technique.",
      allLabel: "Tout",
      featured: "Phare",
      caseStudy: "Voir les détails",
      highlightsTitle: "Points Clés",
      sourceCode: "Profil GitHub",
    },
    experience: {
      eyebrow: "Expérience & Formation",
      title: "Mon parcours",
      highlight: "d'ingénieur",
      description:
        "Stages en Industrie 4.0, IA robotique, applications web d'entreprise et diplôme d'ingénieur à ESPRIT.",
      filters: {
        all: "Tout",
        experience: "Expériences",
        education: "Formation",
      },
    },
    contact: {
      eyebrow: "Contact",
      title: "Disponible immédiatement",
      highlight: "pour votre équipe",
      description:
        "Ouvert aux opportunités en présentiel en Tunisie ou en télétravail en tant qu'ingénieur Full Stack / IA.",
      channelsTitle: "Canaux directs",
      channelsSubtitle:
        "Copiez mon e-mail ou téléphone en un clic, ou contactez-moi sur LinkedIn et GitHub.",
      emailLabel: "E-mail",
      phoneLabel: "Téléphone",
      copy: "Copier",
      copied: "Copié",
      form: {
        name: "Votre Nom",
        namePlaceholder: "Recruteur / Tech Lead",
        email: "Adresse E-mail",
        subject: "Objet",
        subjectPlaceholder: "Opportunité Ingénieur Full Stack / IA",
        message: "Message",
        messagePlaceholder: "Présentez le poste, l'équipe ou le projet...",
        submit: "Préparer le message",
        error: "Veuillez renseigner votre nom, e-mail et message.",
        readyTitle: "Message prêt à être envoyé !",
        readyBody:
          "Cliquez ci-dessous pour ouvrir votre messagerie pré-remplie à destination de Mahdi.",
        sendEmailApp: "Envoyer via Messagerie",
        writeAnother: "Nouveau message",
      },
    },
    resumeModal: {
      eyebrow: "Aperçu du CV (Français)",
      downloadPdf: "Télécharger le PDF Officiel",
      printPdf: "Imprimer",
      profileTitle: "Profil",
      experienceTitle: "Expérience Professionnelle & Formation",
      projectsTitle: "Projets Sélectionnés",
      skillsTitle: "Compétences Techniques",
      certsTitle: "Certifications",
      languagesTitle: "Langues",
    },
    footer: {
      builtWith: "Développé avec Next.js & Tailwind CSS.",
    },
  },
};
