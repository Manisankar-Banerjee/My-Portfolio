export type ProjectNode = {
  id: string;
  label: string;
  detail: string;
};

export type PortfolioProject = {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  githubUrl: string | null;
  liveUrl: string | null;
  coverImage: string | null;
  screenshots: { src: string; alt: string }[];
  status: string;
  featured: boolean;
  problem: string;
  objectives: string[];
  implementation: string[];
  challenges: string[];
  architecture: {
    label: string;
    note: string;
    nodes: ProjectNode[];
  };
};

export const profile = {
  name: "Manisankar Banerjee",
  identity: "Cybersecurity & Cloud Engineering Candidate",
  headline: "Cybersecurity | Cloud Infrastructure | Network Security | IT Engineering",
  introduction:
    "I am a technology professional with practical experience in IT infrastructure, networking, system administration, and technical support. Currently pursuing my MCA, I am developing deeper expertise in cybersecurity, cloud security, vulnerability assessment, and modern infrastructure engineering. Alongside my professional development, I build technology solutions through MB Tech Solutions.",
  email: "bmanisankar7@gmail.com",
  phone: "+91 6295787833",
  githubUrl: "https://github.com/Manisankar-Banerjee",
  linkedinUrl: "https://www.linkedin.com/in/manisankar-banerjee-918301277/",
  companyLinkedinUrl: null as string | null,
};

export const navigation = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Expertise", id: "expertise" },
  { label: "Security Interests", id: "security-interests" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Achievements", id: "achievements" },
  { label: "Labs", id: "labs" },
  { label: "Education", id: "education" },
  { label: "MB Tech Solutions", id: "mb-tech-solutions" },
  { label: "Contact", id: "contact" },
];

export const education = [
  {
    qualification: "Master of Computer Applications",
    detail: "Currently pursuing",
    status: "In progress",
  },
  {
    qualification: "Bachelor of Computer Applications",
    detail: "Cloud Computing & Cyber Security · Jetking Infotrain Ltd / TMV",
    status: "Completed",
  },
  { qualification: "12th", detail: "WBCHSE", status: "Completed" },
  { qualification: "10th", detail: "WBBSE", status: "Completed" },
];

export const skillGroups = [
  {
    id: "networking",
    title: "Networking",
    description: "Connectivity, network operations, and security fundamentals.",
    skills: [
      "TCP/IP",
      "DNS",
      "DHCP",
      "LAN / WAN",
      "Network Troubleshooting",
      "Firewall Fundamentals",
      "Network Security",
    ],
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    description: "Security fundamentals and hands-on assessment tooling.",
    skills: [
      "Vulnerability Assessment",
      "Nmap",
      "Gobuster",
      "Linux Security",
      "Kali Linux",
      "OpenVAS",
      "Security Fundamentals",
      "OWASP Concepts",
      "Access Control",
      "Multi-Factor Authentication",
      "Basic Penetration Testing Concepts",
    ],
  },
  {
    id: "cloud",
    title: "Cloud Infrastructure",
    description: "Foundational services across AWS and Microsoft Azure.",
    skills: [
      "AWS EC2",
      "AWS S3",
      "AWS IAM",
      "AWS Lambda",
      "CloudFormation",
      "Load Balancing",
      "Azure Virtual Machines",
      "Azure Blob Storage",
      "Azure Functions",
      "Azure App Service",
      "Azure Monitor",
      "Microsoft Entra ID / Azure AD",
    ],
  },
  {
    id: "systems",
    title: "System Administration",
    description: "Windows and Linux systems, directories, and troubleshooting.",
    skills: [
      "Windows Server",
      "Active Directory",
      "DNS / DHCP Administration",
      "Windows Troubleshooting",
      "Linux Administration",
      "User & Permission Management",
      "Service Administration",
    ],
  },
  {
    id: "virtualization",
    title: "Virtualization",
    description: "Virtual machine platforms and lab environments.",
    skills: ["VMware", "Oracle VirtualBox", "Hyper-V"],
  },
  {
    id: "development",
    title: "Development",
    description: "Languages and frameworks used across web and API projects.",
    skills: [
      "Python",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "Flask",
      "SQL",
      "REST APIs",
    ],
  },
  {
    id: "ai",
    title: "AI & Machine Learning",
    description: "Applied language models, retrieval systems, and text-processing workflows.",
    skills: [
      "Python",
      "AI / ML Fundamentals",
      "LLMs",
      "Retrieval-Augmented Generation",
      "Ollama",
      "spaCy",
      "OCR",
      "OpenCV",
    ],
  },
];

export const securityInterests = [
  { id: "security-operations", label: "Security Operations", icon: "activity" },
  { id: "cloud-security", label: "Cloud Security", icon: "cloud" },
  {
    id: "vulnerability-assessment",
    label: "Vulnerability Assessment",
    icon: "radar",
  },
  { id: "network-defense", label: "Network Defense", icon: "network" },
  { id: "identity-access", label: "Identity & Access", icon: "lock" },
  { id: "security-monitoring", label: "Security Monitoring", icon: "terminal" },
  {
    id: "infrastructure-hardening",
    label: "Infrastructure Hardening",
    icon: "server",
  },
  { id: "ai-infrastructure", label: "AI & Infrastructure", icon: "shield" },
] as const;

export const experience = [
  {
    id: "woncomp",
    organization: "WONCOMP TECH SOLUTIONS PVT. LTD.",
    title: "IT Engineer",
    dates: "15 June 2023 – 15 November 2025",
    detail:
      "Professional background includes IT infrastructure, networking, system administration, and technical support. Role-specific responsibilities and achievements can be added here when confirmed.",
  },
  {
    id: "jetking",
    organization: "Jetking",
    title: "Lab Coordinator",
    dates: "Approximately 6 months · dates to be confirmed",
    detail:
      "Role-specific responsibilities and achievements have not been provided. Add verified details here before publishing them.",
  },
  {
    id: "mb-tech-solutions",
    organization: "MB Tech Solutions",
    title: "Founder",
    dates: "Current · start date not supplied",
    detail:
      "Building a technology-services identity focused on infrastructure, security, AI solutions, backend development, and automation. No client or delivery claims are made here.",
  },
];

export const projects: PortfolioProject[] = [
  {
    id: "vedavision-careassist",
    slug: "vedavision-careassist",
    title: "Vedavision CareAssist",
    category: "AI / Healthcare Technology",
    description:
      "A multilingual chronic-care engagement and care-coordination solution designed around patient-history collection and healthcare workflow support. It is not a medical diagnosis or prescription system.",
    technologies: [
      "React",
      "Vite",
      "Node.js",
      "Express",
      "SQLite",
      "Prisma",
      "Ollama",
      "RAG",
    ],
    githubUrl: null,
    liveUrl: null,
    coverImage: null,
    screenshots: [],
    status: "Project details supplied · links pending",
    featured: true,
    problem:
      "The project is designed to support multilingual chronic-care engagement and care coordination through patient-history collection and healthcare workflow support.",
    objectives: [
      "Support multilingual patient engagement.",
      "Collect patient history for care-coordination workflows.",
      "Use AI-assisted retrieval to support healthcare engagement, not medical diagnosis or prescriptions.",
    ],
    implementation: [
      "The supplied technology profile includes React, Vite, Node.js, Express, SQLite, Prisma, Ollama, and retrieval-augmented generation (RAG).",
    ],
    challenges: [],
    architecture: {
      label: "Illustrative stack map",
      note: "Shows supplied technologies only. Confirm actual component boundaries and data flow before presenting this as the implemented architecture.",
      nodes: [
        { id: "client", label: "React + Vite", detail: "Client interface" },
        { id: "api", label: "Node.js + Express", detail: "Application API" },
        { id: "data", label: "Prisma + SQLite", detail: "Data layer" },
        { id: "ai", label: "Ollama + RAG", detail: "AI-assisted retrieval" },
      ],
    },
  },
  {
    id: "fasal-setu",
    slug: "fasal-setu",
    title: "Fasal Setu",
    category: "Agricultural Technology",
    description:
      "An agricultural technology platform for crop-rate data, voice API call management, farmer refund workflows, vehicle options for crop transportation and sales, bid monitoring, and administrative permissions.",
    technologies: [],
    githubUrl: null,
    liveUrl: null,
    coverImage: null,
    screenshots: [],
    status: "Implementation details need confirmation",
    featured: true,
    problem:
      "Agricultural selling workflows require coordinated information across crop rates, calls, refunds, transportation options, bids, and administrative permissions.",
    objectives: [
      "Support administrative permissions and voice API call management.",
      "Track farmer refund workflows and crop-rate data.",
      "Represent vehicle options for crop transportation and sales.",
      "Support monitoring of crop bid activity.",
    ],
    implementation: [],
    challenges: [],
    architecture: {
      label: "Concept placeholder",
      note: "This is a configurable placeholder, not a verified system diagram. Replace its nodes with the implemented architecture before publication.",
      nodes: [
        { id: "farmers", label: "Farmer support", detail: "Workflow area" },
        { id: "selling", label: "Crop selling", detail: "Workflow area" },
        { id: "bidding", label: "Bidding", detail: "Workflow area" },
      ],
    },
  },
  {
    id: "labelwise",
    slug: "labelwise",
    title: "LabelWise",
    category: "AI / OCR / Food Technology",
    description:
      "A food-label analysis application using OCR, text processing, and structured information extraction.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Flask",
      "SQLite",
      "OpenCV",
      "Tesseract OCR",
      "spaCy",
      "Python",
    ],
    githubUrl: null,
    liveUrl: null,
    coverImage: null,
    screenshots: [],
    status: "Project details supplied · links pending",
    featured: true,
    problem:
      "Food labels contain information that can be difficult to review quickly. LabelWise explores OCR and text-processing workflows to structure that information.",
    objectives: [
      "Process label images using OCR.",
      "Apply text processing and structured information extraction.",
    ],
    implementation: [
      "The supplied technology profile includes React, TypeScript, Vite, Flask, SQLite, OpenCV, Tesseract OCR, spaCy, and Python.",
    ],
    challenges: [],
    architecture: {
      label: "Illustrative stack map",
      note: "Shows supplied technologies only. Confirm actual component boundaries and data flow before presenting this as the implemented architecture.",
      nodes: [
        { id: "client", label: "React + TypeScript", detail: "Vite interface" },
        { id: "api", label: "Flask + Python", detail: "Application API" },
        { id: "ocr", label: "OpenCV + Tesseract", detail: "Image text extraction" },
        { id: "data", label: "spaCy + SQLite", detail: "Text and data layer" },
      ],
    },
  },
];

export const achievements = [
  {
    id: "tcs-hackquest-season-11",
    name: "TCS HackQuest · Season 11",
    category: "Cybersecurity competition",
    detail: "Successfully passed Round 1",
    result: "Round 1 score: 2000",
    note: "This is a round-level achievement, not a job offer or final selection.",
  },
];

export const labTracks = [
  "Kali Linux labs",
  "Nmap exercises",
  "Network analysis",
  "Vulnerability assessment",
  "Linux administration",
  "Cloud security experiments",
];

export const ctfWriteups: {
  id: string;
  challenge: string;
  platform: string;
  category: string;
  difficulty: string;
  techniques: string[];
  writeupUrl: string | null;
  repositoryUrl: string | null;
}[] = [];

export const learningTopics = [
  "Cybersecurity",
  "Cloud Security",
  "Network Security",
  "AI & Machine Learning",
  "Infrastructure Engineering",
];

export const business = {
  name: "MB Tech Solutions",
  tagline: "Building Smarter. Securing Tomorrow.",
  founder: "Manisankar Banerjee",
  companyLinkedinUrl: null as string | null,
  services: [
    "Cloud & IT Infrastructure",
    "Network Engineering",
    "Cybersecurity & Cloud Security",
    "AI / LLM / RAG Solutions",
    "Backend & API Development",
    "Workflow Automation",
  ],
  note: "No independent company domain or verified company LinkedIn URL has been supplied. Service descriptions are capability areas, not claims of completed client engagements.",
};

export const certifications: { name: string; issuer: string; url: string | null }[] =
  [];

export const additionalTraining = [
  { name: "Diploma in Computer Application (DCA)", type: "Diploma" },
  {
    name: "Advanced Diploma in Computer Application (ADCA)",
    type: "Diploma",
  },
  {
    name: "Advanced Diploma in Hardware and Networking (ADHN)",
    type: "Diploma",
  },
  {
    name: "Cisco CCNA",
    type: "Training · certification status not confirmed",
  },
];
