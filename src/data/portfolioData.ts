export type ThemeMode = 'light' | 'dark';

export interface SceneChapter {
  id: string;
  code: string;
  label: string;
  shortLabel: string;
}

export const SCENE_CHAPTERS: SceneChapter[] = [
  { id: 'home', code: '01', label: 'INIT // HERO', shortLabel: 'HOME' },
  { id: 'about', code: '02', label: 'ABOUT // PROFILE', shortLabel: 'ABOUT' },
  { id: 'skills', code: '03', label: 'SKILLS // STACK', shortLabel: 'SKILLS' },
  { id: 'experience', code: '04', label: 'EXPERIENCE // LOGS', shortLabel: 'EXPERIENCE' },
  { id: 'projects', code: '05', label: 'PROJECTS // BUILDS', shortLabel: 'PROJECTS' },
  { id: 'contact', code: '06', label: 'CONTACT // UPLINK', shortLabel: 'CONTACT' },
];

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  duration: string;
  location: string;
  featured?: boolean;
  description?: string;
  bullets?: string[];
  tags: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'neosol',
    role: 'Full Stack Developer',
    company: 'Neosol Energy',
    duration: 'Aug 2026 – Present',
    location: 'Mumbai',
    featured: true,
    bullets: [
      'Built real-time monitoring dashboards and onboarding portals using React 19, Vite, Chart.js, Node.js (Express 5), and WebSockets with JWT and RBAC authentication.',
      'Architected a real-time telemetry pipeline (Apache Kafka, Apache Flink in Java, ClickHouse, and async Redis 7) processing 3.6M data points per cycle (~43M events/min peak, ~18.7B records/day avg).',
      'Automated zero-SSH CI/CD deployments across multiple repositories via GitHub Actions (AWS IAM OIDC), CloudFront invalidations, and AWS SSM while optimizing VPC networking and Docker workloads.',
    ],
    tags: [
      'React 19',
      'Node.js',
      'Express 5',
      'WebSockets',
      'Apache Kafka',
      'Apache Flink',
      'ClickHouse',
      'Redis 7',
      'Java 17',
      'Python 3',
      'AWS',
      'Docker',
      'GitHub Actions',
    ],
  },
  {
    id: 'digital-crown',
    role: 'React Intern',
    company: 'Digital Crown LLP Solutions',
    duration: 'July 2025 – Oct 2025',
    location: 'Navi Mumbai (Hybrid)',
    description:
      'Designed scalable React applications for enterprise projects. Built 15+ modular components with state management and API integration. Implemented performance improvements reducing load time by 25% and ensuring stable production.',
    tags: ['React', 'State Management', 'API Integration', 'Performance Optimization'],
  },
  {
    id: 'checkexplore',
    role: 'Full Stack Intern',
    company: 'CheckExplore Technologies',
    duration: 'Jun 2024 – Aug 2024',
    location: 'Navi Mumbai (On-Site)',
    description:
      'Designed and developed 10+ dynamic app screens with responsive UI and reusable components, improving UX for ~1000 daily users. Built an Angular app managing 5+ complex workflows with API integrations. Collaborated with the AI team integrating machine learning features.',
    tags: ['React', 'Angular', 'Node.js', 'REST APIs', 'Machine Learning', 'Responsive UI'],
  },
  {
    id: 'ibm',
    role: 'Data Analytics Internship',
    company: 'IBM SkillsBuild Summer Internship',
    duration: 'Summer Internship',
    location: 'Remote',
    description:
      "Completed IBM's Data Analytics Summer Internship program, gaining hands-on experience with data analysis, visualization, and business intelligence tools. Worked on real-world datasets to derive actionable insights and applied statistical techniques to solve analytical problems.",
    tags: ['Data Analytics', 'IBM SkillsBuild', 'Data Visualization', 'Statistics', 'Business Intelligence'],
  },
];

export interface SkillGroup {
  id: string;
  category: string;
  subtitle: string;
  accent: 'emerald' | 'blue' | 'violet' | 'cyan' | 'amber';
  coreMetrics: { name: string; level: number; note: string }[];
  stack: { name: string; code: string }[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'backend-springboot',
    category: 'Backend & Spring Boot',
    subtitle: 'Enterprise Java services, REST APIs, auth & Node.js runtimes',
    accent: 'emerald',
    coreMetrics: [
      { name: 'Java 17, Spring Boot & Maven', level: 92, note: 'REST APIs, Builds & Microservices' },
      { name: 'Spring Security, JWT & RBAC', level: 88, note: 'Auth & Role Guardrails' },
      { name: 'Spring Data JPA / Hibernate', level: 88, note: 'ORM & Query Tuning' },
      { name: 'Node.js & Express 5', level: 90, note: 'Async APIs & WebSockets' },
    ],
    stack: [
      { name: 'Spring Boot', code: 'SB' },
      { name: 'Spring Security', code: 'SEC' },
      { name: 'Spring Data JPA', code: 'JPA' },
      { name: 'Hibernate', code: 'HIB' },
      { name: 'Java 17', code: 'JV17' },
      { name: 'Microservices', code: 'MS' },
      { name: 'Maven', code: 'MVN' },
      { name: 'REST APIs', code: 'API' },
      { name: 'Node.js', code: 'NODE' },
      { name: 'Express 5', code: 'EXP5' },
      { name: 'JWT & RBAC', code: 'JWT' },
      { name: 'Python 3', code: 'PY3' },
    ],
  },
  {
    id: 'frontend',
    category: 'Frontend & UI Engineering',
    subtitle: 'High-frame-rate interfaces, SSR & interactive dashboards',
    accent: 'cyan',
    coreMetrics: [
      { name: 'React 19 & Next.js', level: 95, note: 'SSR, App Router & Hooks' },
      { name: 'Redux & Redux Toolkit', level: 90, note: 'Global State & RTK Query' },
      { name: 'TypeScript & JavaScript (ES6+)', level: 94, note: 'Strict Typed Architecture' },
      { name: 'Tailwind, Styled Components & Chart.js', level: 90, note: 'Motion & Data Viz' },
      { name: 'Vite & Responsive UI', level: 90, note: 'Fast Bundling & UX' },
    ],
    stack: [
      { name: 'React 19', code: 'R19' },
      { name: 'Next.js', code: 'NEXT' },
      { name: 'Redux', code: 'RDX' },
      { name: 'Redux Toolkit', code: 'RTK' },
      { name: 'TypeScript', code: 'TS' },
      { name: 'JavaScript ES6+', code: 'JS' },
      { name: 'Vite', code: 'VITE' },
      { name: 'Tailwind CSS', code: 'TW' },
      { name: 'Chart.js', code: 'CHRT' },
      { name: 'Framer Motion', code: 'FM' },
    ],
  },
  {
    id: 'data-streaming',
    category: 'Data, Streaming & Databases',
    subtitle: 'Event pipelines, OLAP analytics, caching & persistence',
    accent: 'blue',
    coreMetrics: [
      { name: 'Apache Kafka & Apache Flink', level: 88, note: 'Real-Time Event Streams' },
      { name: 'ClickHouse & SQL', level: 88, note: 'Time-Series & OLAP' },
      { name: 'Redis 7 & WebSockets (ws)', level: 90, note: 'Caching & Live Streams' },
      { name: 'PostgreSQL, MySQL & MongoDB', level: 90, note: 'Relational & NoSQL' },
    ],
    stack: [
      { name: 'Apache Kafka', code: 'KFK' },
      { name: 'Apache Flink', code: 'FLK' },
      { name: 'ClickHouse', code: 'CH' },
      { name: 'Redis 7', code: 'RDS' },
      { name: 'WebSockets', code: 'WS' },
      { name: 'PostgreSQL', code: 'PG' },
      { name: 'MySQL', code: 'SQL' },
      { name: 'MongoDB', code: 'MDB' },
      { name: 'GraphQL', code: 'GQL' },
    ],
  },
  {
    id: 'cloud-devops',
    category: 'Cloud, CI/CD & DevOps',
    subtitle: 'Containerized deployments, AWS networking & automation',
    accent: 'violet',
    coreMetrics: [
      { name: 'AWS (EC2, S3, CloudFront, VPC, ALB)', level: 86, note: 'Cloud Architecture' },
      { name: 'IAM OIDC & AWS SSM', level: 88, note: 'Zero-SSH Automation' },
      { name: 'Docker & GitHub Actions', level: 90, note: 'CI/CD Pipelines' },
      { name: 'Linux, Nginx & PM2', level: 88, note: 'Production Ops' },
    ],
    stack: [
      { name: 'AWS EC2 / S3', code: 'AWS' },
      { name: 'CloudFront / ALB', code: 'CF' },
      { name: 'VPC & MSK', code: 'VPC' },
      { name: 'IAM OIDC & SSM', code: 'OIDC' },
      { name: 'Docker', code: 'DCK' },
      { name: 'GitHub Actions', code: 'GHA' },
      { name: 'Nginx', code: 'NGX' },
      { name: 'PM2', code: 'PM2' },
      { name: 'Linux', code: 'LNX' },
      { name: 'Git / GitHub', code: 'GIT' },
      { name: 'Postman', code: 'PM' },
    ],
  },
  {
    id: 'web3-ai',
    category: 'Blockchain & AI',
    subtitle: 'Smart contracts, decentralized storage & applied ML',
    accent: 'amber',
    coreMetrics: [
      { name: 'Solidity, Web3.js & Ethers.js', level: 86, note: 'Smart Contracts & DApps' },
      { name: 'IPFS & Truffle', level: 82, note: 'Decentralized Storage' },
      { name: 'GenAI, TensorFlow & PyTorch', level: 74, note: 'Applied ML & Verification' },
    ],
    stack: [
      { name: 'Solidity', code: 'SOL' },
      { name: 'Web3.js', code: 'W3' },
      { name: 'Ethers.js', code: 'ETH' },
      { name: 'IPFS', code: 'IPFS' },
      { name: 'Truffle', code: 'TRF' },
      { name: 'GenAI', code: 'AI' },
      { name: 'TensorFlow', code: 'TF' },
      { name: 'PyTorch', code: 'PT' },
    ],
  },
  {
    id: 'core-cs',
    category: 'Core CS & Architecture',
    subtitle: 'Algorithmic foundations, distributed systems & design patterns',
    accent: 'emerald',
    coreMetrics: [
      { name: 'Data Structures & Algorithms', level: 92, note: 'Problem Solving' },
      { name: 'System Design & Design Patterns', level: 88, note: 'Scalable Services' },
      { name: 'DBMS, Operating Systems & Networks', level: 86, note: 'Core Fundamentals' },
    ],
    stack: [
      { name: 'DSA', code: 'DSA' },
      { name: 'System Design', code: 'SYS' },
      { name: 'Design Patterns', code: 'DP' },
      { name: 'DBMS', code: 'DB' },
      { name: 'Computer Networks', code: 'NET' },
      { name: 'Operating Systems', code: 'OS' },
      { name: 'OOP', code: 'OOP' },
      { name: 'C', code: 'C' },
    ],
  },
];

export interface IamSimulationScenario {
  id: 'allow' | 'boundary' | 'deny';
  label: string;
  decision: 'ALLOW' | 'RESTRICTED' | 'EXPLICIT DENY';
  latency: string;
  principal: string;
  boundary: string;
  policySnippet: string[];
}

export const SECURE_IAM_SCENARIOS: IamSimulationScenario[] = [
  {
    id: 'allow',
    label: 'Allow',
    decision: 'ALLOW',
    latency: '0.4ms',
    principal: 'arn:iam::org/prod-role',
    boundary: 'MaxScopeBoundary (Pass)',
    policySnippet: [
      '"Effect": "Allow",',
      '"Action": ["iam:AssumeRole", "infra:Deploy"],',
      '"Boundary": "ZeroTrustMaxScope"',
    ],
  },
  {
    id: 'boundary',
    label: 'Boundary',
    decision: 'RESTRICTED',
    latency: '0.5ms',
    principal: 'arn:iam::org/ci-runner',
    boundary: 'DevBoundary (Blocked)',
    policySnippet: [
      '"ManagedPolicy": "Allow *",',
      '"PermissionBoundary": "Deny iam:Delete*",',
      '"Result": "Implicit Deny"',
    ],
  },
  {
    id: 'deny',
    label: 'Deny',
    decision: 'EXPLICIT DENY',
    latency: '0.3ms',
    principal: 'arn:iam::org/guest',
    boundary: 'GlobalGuardrail (Blocked)',
    policySnippet: [
      '"Effect": "Deny",',
      '"Action": "secrets:Export*",',
      '"Override": "Precedence #1"',
    ],
  },
];

export interface ProjectItem {
  id: number;
  slug: string;
  title: string;
  badge?: string;
  headline?: string;
  description: string;
  architectureNote?: string;
  image: string;
  category: 'Web App' | 'Mobile App' | 'Web3 & AI';
  tags: string[];
  demoLink: string;
  codeLink: string;
  isSecureIam?: boolean;
  requiresWallet?: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 0,
    slug: 'secure-iam',
    title: 'SecureIAM',
    badge: 'Enterprise IAM Platform',
    headline: 'Secure Your Infrastructure With Zero Trust',
    description:
      'Enterprise IAM Platform — Secure Your Infrastructure With Zero Trust. Empower your organization with fine-grained access controls, managed policies, permission boundaries, and real-time audit compliance — all in one self-hosted platform.',
    architectureNote:
      'AWS IAM-style policy evaluation engine supporting managed policies, explicit deny overrides, permission boundaries, role assumption, and real-time audit compliance.',
    image: '/images/secureiam.jpg',
    category: 'Web App',
    tags: [
      'Enterprise IAM',
      'Zero Trust',
      'Managed Policies',
      'Permission Boundaries',
      'Audit Compliance',
      'Self-Hosted',
    ],
    demoLink: 'https://secure-iam.vercel.app/',
    codeLink: 'https://github.com/balram16/SecureIAM',
    isSecureIam: true,
  },
  {
    id: 1,
    slug: 'swift-claim',
    title: 'Swift Claim',
    badge: 'GenAI InsurTech',
    description:
      'Insurance Marketplace and Protocol enabling automated claim settlements using AI-based Verification with lightning-fast processing and instant payouts.',
    architectureNote:
      'Automated document verification pipeline combining GenAI inference with dual SQL/NoSQL persistence and JWT-secured settlement workflows.',
    image: '/images/trustlynk.png',
    category: 'Web App',
    tags: ['React', 'PostgreSQL', 'GenAI', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    demoLink: 'https://swify-nine.vercel.app/',
    codeLink: 'https://github.com/balram16/swify',
  },
  {
    id: 2,
    slug: 'swapsewa',
    title: 'SwapSewa',
    badge: 'Real-Time P2P',
    description:
      'A peer-to-peer barter platform that helps users exchange goods and services without monetary transactions, promoting sustainable and community-driven trading.',
    architectureNote:
      'Full-stack barter matching engine powered by WebSockets for live trade negotiation and JWT-authenticated user inventory management.',
    image: '/images/swapsewa.png',
    category: 'Web App',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'WebSockets'],
    demoLink: 'https://swapsewa-full.vercel.app/',
    codeLink: 'https://github.com/balram16/swapsewa-full',
  },
  {
    id: 3,
    slug: 'farming-trading',
    title: 'Farming Trading App',
    badge: 'Web3 Escrow',
    description:
      'A decentralized marketplace for farmers to sell crops directly to buyers using smart contracts for escrow and transparent settlement.',
    architectureNote:
      'Solidity escrow contracts integrated via Ethers.js with an Express + MongoDB marketplace catalog.',
    image: '/images/farmer.png',
    category: 'Web3 & AI',
    tags: ['React', 'Solidity', 'Ethers.js', 'Node.js', 'Express', 'MongoDB'],
    demoLink: '',
    codeLink: '',
    requiresWallet: true,
  },
  {
    id: 4,
    slug: 'crowd-detector',
    title: 'Crowd Detector',
    badge: 'Geo + AI Mobile',
    description:
      'Mobile app to monitor real-time crowd density, traffic, and emergency services using location tracking and AI.',
    architectureNote:
      'Cross-platform React Native + Expo client streaming geospatial density telemetry over WebSockets and Google Maps API.',
    image: '/images/crowd.png',
    category: 'Mobile App',
    tags: ['React Native', 'Expo', 'Express.js', 'MongoDB', 'Google Maps API', 'WebSockets'],
    demoLink: '',
    codeLink: 'https://github.com/balram16/Crowd_Detector.git',
  },
  {
    id: 5,
    slug: 'chatty',
    title: 'Chatty',
    badge: 'E2EE + IPFS',
    description:
      'A privacy-first messaging platform with end-to-end encryption, smart contract authentication, and IPFS-based media storage.',
    architectureNote:
      'Decentralized identity verification via Solidity smart contracts with encrypted messaging payloads and IPFS media pinning.',
    image: '/images/chatty.jpg',
    category: 'Web3 & AI',
    tags: ['React', 'Solidity', 'Web3.js', 'IPFS', 'Truffle', 'Node.js'],
    demoLink: 'https://chatty-phi-six.vercel.app/',
    codeLink: 'https://github.com/balram16/Chat_App.git',
    requiresWallet: true,
  },
];

export const TECH_MARQUEE_ROW_1 = [
  'SPRING BOOT',
  'JAVA 17 & MAVEN',
  'REACT 19 & NEXT.JS',
  'REDUX TOOLKIT',
  'NODE.JS & EXPRESS 5',
  'TYPESCRIPT',
  'APACHE KAFKA',
  'APACHE FLINK',
  'CLICKHOUSE',
  'REDIS 7',
];

export const TECH_MARQUEE_ROW_2 = [
  'SPRING SECURITY & JPA',
  'MICROSERVICES',
  'AWS & DOCKER',
  'GITHUB ACTIONS CI/CD',
  'POSTGRESQL & MONGODB',
  'WEBSOCKETS',
  'SOLIDITY & WEB3',
  'PYTHON 3',
  'LINUX & NGINX',
];
