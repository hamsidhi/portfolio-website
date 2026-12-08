export const techSkills = [
  {
    name: 'Python',
    icon: 'SiPython',
    color: '#3776AB',
    description: 'Core backbone for AI systems, FastAPI backends, NLP pipelines, data processing, and automation CLI tools.',
  },
  {
    name: 'Power BI',
    icon: 'BarChart3',
    color: '#F2C811',
    description: 'Primary BI platform for transforming raw ERP exports into interactive dashboards and operational metrics.',
  },
  {
    name: 'PostgreSQL & SQL',
    icon: 'SiPostgresql',
    color: '#4169E1',
    description: 'Relational database querying, schema design, and transactional data storage for data platforms like AGMIS.',
  },
  {
    name: 'Machine Learning',
    icon: 'BrainCircuit',
    color: '#8B5CF6',
    description: 'Supervised ML modeling with Scikit-learn, TF-IDF vectorization, Naive Bayes, and predictive risk scoring.',
  },
  {
    name: 'RAG & AI Agents',
    icon: 'TbBrandOpenai',
    color: '#10A37F',
    description: 'Designing structured system prompts, vector document retrieval, and low-latency voice conversational agents.',
  },
  {
    name: 'Data Science & Pandas',
    icon: 'SiPandas',
    color: '#150458',
    description: 'Data cleaning, feature engineering, statistical analysis, and exploratory data visualization across large datasets.',
  },
  {
    name: 'Workflow Automation',
    icon: 'Workflow',
    color: '#F97316',
    description: 'Connecting APIs, webhooks, CLI scripts, and local LLM pipelines to eliminate manual operational overhead.',
  },
]

export interface SkillCategory {
  title: 'AI & LLM Systems' | 'Data Science & Analytics' | 'Automation' | 'Backend & Databases' | 'Business Intelligence' | 'Professional Mindset';
  skills: string[];
}

export const categorizedSkills: SkillCategory[] = [
  { title: 'AI & LLM Systems', skills: ['Applied AI', 'Prompt Engineering', 'RAG Systems', 'NLP', 'AI Agents', 'LLM Integration', 'Groq API', 'Ollama'] },
  { title: 'Data Science & Analytics', skills: ['Data Cleaning', 'Feature Engineering', 'Pandas', 'NumPy', 'Scikit-Learn', 'Statistical Modeling', 'Predictive Scoring'] },
  { title: 'Automation', skills: ['Workflow Automation', 'Webhooks', 'Process Optimization', 'CLI Tools', 'Media Automation', 'Automated Testing'] },
  { title: 'Backend & Databases', skills: ['Python', 'FastAPI', 'PostgreSQL', 'SQL', 'REST APIs', 'JSON Schema', 'Joblib'] },
  { title: 'Business Intelligence', skills: ['Power BI', 'Microsoft Excel', 'Data Visualization', 'Interactive Dashboards', 'KPI Tracking'] },
  { title: 'Professional Mindset', skills: ['Business Thinking', 'Product Ownership', 'Problem Solving', 'Technical Communication', 'Execution First'] },
]

export const whyWorkWithMe = [
  {
    title: 'Business-First Mindset',
    body: 'I start with the operational problem and target outcome, choosing technology that drives verifiable business results.',
  },
  {
    title: 'Production-Ready AI Systems',
    body: 'I engineer functional AI systems—voice agents, RAG search pipelines, and document synthesizers—backed by clean repositories.',
  },
  {
    title: 'Relentless Execution',
    body: 'Ideas become working code quickly. I ship fast, iterate deliberately, and focus on system reliability.',
  },
  {
    title: 'Product & UX Focus',
    body: 'I design applications for real users and real workflows, balancing interface clarity with technical efficiency.',
  },
  {
    title: 'Automation Bias',
    body: 'I identify repetitive manual bottlenecks and replace them with predictable script automations and webhooks.',
  },
  {
    title: 'Continuous Technical Growth',
    body: 'AI moves rapidly. I continuously build hands-on projects to translate new model capabilities into practical tools.',
  },
]

export const businessValue = [
  {
    title: '24/7 Service Availability',
    body: 'Automated AI agents handle customer inquiries instantly outside standard business hours.',
  },
  {
    title: 'Lower Operational Costs',
    body: 'Automating routine intake and reporting frees up team members for higher-leverage strategic work.',
  },
  {
    title: 'Instant Lead Qualification',
    body: 'Conversational agents structure and qualify customer intent before routing to sales teams.',
  },
  {
    title: 'Grounded & Predictable AI',
    body: 'Structured prompts and vector retrieval ensure AI outputs remain accurate, safe, and on-brand.',
  },
]

export interface CredentialLink {
  label: string
  url: string
}

export interface TimelineItem {
  title: string
  company: string
  date: string
  description: string
  achievements: string[]
  type: 'work' | 'education' | 'project' | 'leadership'
  credentialUrl?: string
  credentials?: CredentialLink[]
}

export const experienceTimeline: TimelineItem[] = [
  {
    title: 'Applied AI Engineer Intern',
    company: 'Dhruvion',
    date: 'Jul 2026 – Dec 2026',
    description: 'Supporting the development of Dhruvion’s AI-powered Generative Engine Optimization (GEO) platform.',
    achievements: [
      'Building AI-driven audit workflows using LLMs, prompt engineering, and evidence-based analysis.',
      'Developing automated data pipelines, API integrations, and intelligent systems to analyse brand visibility across AI search, websites, and public web sources.',
      'Improving system reliability through testing, structured data processing, and evidence-backed scoring.',
      'Applying responsible AI, security, and privacy practices throughout development.',
    ],
    type: 'work',
    credentials: [
      { label: 'View Appointment Letter', url: '/assets/credentials/Dhruvion_Appointment_Letter.pdf' },
    ],
  },
  {
    title: 'Artificial Intelligence Intern',
    company: 'Codec Technologies',
    date: 'Jul 2026 – Aug 2026',
    description: 'Engineered intelligent AI workflows and predictive automation solutions in an AICTE & ICAC approved program.',
    achievements: [
      'Engineered machine learning pipelines and optimized model inference performance under weekly supervisor evaluations.',
      'Delivered production-grade IT project milestones covering data extraction, prompt engineering, and API integration ahead of target deadlines.',
      'Earned top performance evaluation ratings for delivering robust, validated technical deliverables.',
    ],
    type: 'work',
    credentials: [
      { label: 'View Offer Letter', url: '/assets/credentials/Codec_Technologies_AI_Intern_Offer_Letter.pdf' },
      { label: 'View Certificate', url: '/assets/credentials/Codec_Technologies_AI_Intern_Certificate.pdf' },
    ],
  },
  {
    title: 'Data Analyst Intern',
    company: 'Sahil Dresses',
    date: 'Dec 2023 – May 2024',
    description: 'Transformed operational sales and inventory data into actionable business intelligence dashboards.',
    achievements: [
      'Built end-to-end data processing pipelines converting raw ERP exports into interactive Power BI dashboards for management decision-making.',
      'Identified key sales anomalies and stock velocity metrics that improved inventory restocking efficiency.',
      'Automated recurring weekly reporting, eliminating manual spreadsheet entry and saving 5+ hours per week.',
    ],
    type: 'work',
    credentialUrl: '/assets/credentials/Sahil_Dresses.jpg',
  },
  {
    title: 'AI & Data Systems Development',
    company: 'Personal & Open Source Projects',
    date: '2024 – Present',
    description: 'Architected and published 10+ open-source AI applications, data analytics platforms, and automation tools on GitHub.',
    achievements: [
      'Architected AGMIS, an academic data intelligence platform with PostgreSQL integration and ML risk scoring.',
      'Developed a real-estate AI voice agent achieving 24/7 automated lead qualification and appointment scheduling.',
      'Created Huntii Analyser and Natural Voice RAG engines for multi-document synthesis and sub-4s voice Q&A.',
      'Created an autonomous n8n AI Restaurant Agent combining Mistral LLM, Simple Memory, and Google Sheets APIs for live menu & order automation.',
    ],
    type: 'project',
  },
  {
    title: 'BSc in Data Science',
    company: 'Atharva College of Engineering',
    date: '2022 – 2025',
    description: 'Academic degree in Data Science, Machine Learning, Statistical Modeling, and Relational Database Management.',
    achievements: [
      'Maintained CGPI of 8.5 with specialized focus on Python programming, scikit-learn models, and SQL/PostgreSQL databases.',
      'Completed practical coursework in business analytics, data visualization with Power BI, and machine learning pipelines.',
    ],
    type: 'education',
  },
  {
    title: 'National Cadet Corps (NCC) Leadership',
    company: 'NCC Unit',
    date: '2022 – 2024',
    description: 'Disciplined squad leadership, drill coordination, and operational team management under structured conditions.',
    achievements: [
      'Developed strong decision-making, crisis communication, and execution discipline across field exercises.',
      'Led cadet units in official drill parades and community outreach leadership initiatives.',
    ],
    type: 'leadership',
  },
  {
    title: 'State-Level Basketball Player',
    company: 'State Sports Association',
    date: '2021 – 2023',
    description: 'Competitive athlete representing regional teams in state-level championship tournaments.',
    achievements: [
      'Fostered high-pressure composure, split-second decision making, and team collaboration in competitive environments.',
    ],
    type: 'leadership',
  },
]

export interface SpeakingClip {
  src: string
  poster: string
  label: string
  portrait?: boolean
}

export interface SpeakingEngagement {
  title: string
  kind: string
  institution: string
  department: string
  date: string
  dateLabel: string
  audience: string
  time: string
  venue: string
  role: string
  summary: string
  topics: string[]
  takeaway: string
  tags: string[]
  photos: { src: string; alt: string; caption: string }[]
  clips: SpeakingClip[]
}

export const speakingEngagements: SpeakingEngagement[] = [
  {
    title: 'Applied AI for Everyday Life',
    kind: 'Guest Lecture',
    institution: 'Atharva University, Mumbai',
    department: 'School of Computer Science and Application · Department of Data Science',
    date: '23 October 2026',
    dateLabel: 'Oct 2026',
    audience: 'FY B.Sc. Data Science students (Batch A)',
    time: '12:30 PM – 1:30 PM',
    venue: 'Classroom No. 17, 17th Floor',
    role: 'Invited Guest Speaker · Alumni Engagement',
    summary:
      'Delivered an interactive one-hour guest lecture on how artificial intelligence can improve productivity, learning, and problem-solving when used thoughtfully.',
    topics: [
      'Applied AI engineering and real-world applications',
      'Prompt engineering and effective AI workflows',
      'Responsible AI use, critical thinking, and output verification',
      'Practical demonstrations of AI tools and automation',
      'Introduction to AI orchestration and Generative Engine Optimization (GEO)',
    ],
    takeaway:
      'The session encouraged students to use AI as a tool for learning and problem-solving, not as a replacement for their own thinking.',
    tags: ['Applied AI', 'Prompt Engineering', 'AI Automation', 'Knowledge Sharing'],
    photos: [
      {
        src: '/assets/guest-lecture/session-poster.jpg',
        alt: 'Hamza Siddiqui presenting at the Applied AI for Everyday Life guest lecture, with the event poster on screen',
        caption: 'At the lectern, with the official session poster on screen.',
      },
      {
        src: '/assets/guest-lecture/slide-walkthrough.jpg',
        alt: 'Hamza Siddiqui walking through a prompt-engineering slide during the lecture',
        caption: 'Walking students through a prompt-testing exercise: run the same prompt on two AIs, then compare and verify.',
      },
    ],
    clips: [
      { src: '/assets/guest-lecture/clip-1.mp4', poster: '/assets/guest-lecture/clip-1-poster.jpg', label: 'Prompt stress test walkthrough' },
      { src: '/assets/guest-lecture/clip-2.mp4', poster: '/assets/guest-lecture/clip-2-poster.jpg', label: 'Lessons from one bad day' },
      { src: '/assets/guest-lecture/clip-3.mp4', poster: '/assets/guest-lecture/clip-3-poster.jpg', label: 'Live explanation', portrait: true },
      { src: '/assets/guest-lecture/clip-4.mp4', poster: '/assets/guest-lecture/clip-4-poster.jpg', label: 'Q&A moment', portrait: true },
    ],
  },
]

export const course = {
  title: 'Applied AI for Everyday Life',
  provider: 'AI-Daily Academy',
  url: 'https://topmate.io/ai_daily_academy/2442440',
  tagline: 'A 14-day, no-coding certificate course on using AI for study, jobs, work and daily life.',
  summary:
    'Learn to put ChatGPT, Claude and Gemini to practical use in 14 days, with no coding required. Lessons come as an Obsidian vault, backed by ready-to-use prompts and practice projects.',
  tools: ['ChatGPT', 'Claude', 'Gemini'],
  stats: [
    { value: '14', label: 'Days' },
    { value: '6', label: 'Modules' },
    { value: '18', label: 'Lessons' },
    { value: '52', label: 'Prompts' },
  ],
  includes: [
    '6 modules and 18 lessons in an Obsidian vault',
    '52 copy-paste prompts and a cheat sheet',
    '6 practice projects',
    'Verifiable Certificate of Completion',
  ],
  useCases: [
    { title: 'Study', body: 'Use AI as a learning partner for your studies.' },
    { title: 'Jobs', body: 'Put AI to work on your job search.' },
    { title: 'Work', body: 'Apply AI to the tasks you handle at work.' },
    { title: 'Daily Life', body: 'Make AI useful for everyday decisions and chores.' },
  ],
}

export interface Education {
  degree: string
  institution: string
  timeline: string
  cgpi?: string
  coursework?: string[]
}

export const educationTimeline: Education[] = [
  {
    degree: 'BSc in Data Science',
    institution: 'Atharva College of Engineering',
    timeline: '2022 – 2025',
    cgpi: '8.5',
    coursework: ['Machine Learning', 'Database Management (SQL)', 'Statistical Modeling', 'Python Programming', 'Data Visualization'],
  }
]

export interface Certification {
  name: string
  issuer: string
  logoPath?: string
  date?: string
  credentialUrl?: string
}

export const certificationsTier1: Certification[] = [
  { name: 'AI Fluency: Framework and Foundations', issuer: 'Claude Academy', credentialUrl: 'https://academy.claude.com/verify/91b3dd515a42426e16e6142f4fe001f9', date: '2026' },
  { name: 'Claude 101', issuer: 'Claude Academy', credentialUrl: 'https://academy.claude.com/verify/17d47888d471d6b001fdff4f50a89a1f', date: '2026' },
  { name: 'IBM SkillsBuild: AI Aware Certificate', issuer: 'IBM', credentialUrl: '/assets/credentials/Hamza_Siddiqui_AI_AWARE_CERTIFICATE.png', date: '2024' },
  { name: 'IBM SkillsBuild: AI Appreciate Certificate', issuer: 'IBM', credentialUrl: '/assets/credentials/Hamza_Siddiqui_AI_APPRECIATE_CERTIFICATE.png', date: '2024' },
  { name: 'Make Agentic AI Work for You', issuer: 'IBM', credentialUrl: '/assets/credentials/MakeAgenticAIWorkforYou_Badge20260407-30-d6j8n3.pdf', date: '2026' },
  { name: 'IBM SkillsBuild: Introduction to Retrieval-Augmented Generation', issuer: 'IBM', credentialUrl: '/assets/credentials/Digital_Sticker__Introduction_to_Retrieval-Augmented_Generation.png', date: '2024' },
  { name: 'IBM SkillsBuild: Unleashing the Power of AI Agents', issuer: 'IBM', credentialUrl: '/assets/credentials/Digital_Sticker_Unleashing_the_Power_of_AI_Agents.png', date: '2024' },
  { name: 'IBM SkillsBuild: The Rise of Multiagent Systems', issuer: 'IBM', credentialUrl: '/assets/credentials/Digital_Sticker_The_Rise_of_Multiagent_Systems.png', date: '2024' },
  { name: 'Microsoft Certified: Power BI', issuer: 'Microsoft', credentialUrl: '/assets/credentials/PowerBI.pdf', date: '2024' },
  { name: 'Microsoft Excel: Excel from Beginner to Advanced', issuer: 'Microsoft', credentialUrl: '/assets/credentials/Microsoft_Excel_-_Excel_from_Beginner_to_Advanced.pdf', date: '2024' },
]

export const certificationsTier2: Certification[] = [
  { name: 'Artificial Intelligence Intern Certificate', issuer: 'Codec Technologies', credentialUrl: '/assets/credentials/Codec_Technologies_AI_Intern_Certificate.pdf', date: '2026' },
  { name: 'Industrial Training: EV Conversion & Automotive Tech', issuer: 'GoGo A1', credentialUrl: '/assets/credentials/GOGOA1.jpg', date: '2023' },
  { name: 'Industry Training (Atharva)', issuer: 'Atharva Engineering', credentialUrl: '/assets/credentials/Indrustry_traning_(Atharva).jpg', date: '2023' },
  { name: 'Data Analyst Intern Certificate', issuer: 'Sahil Dresses', credentialUrl: '/assets/credentials/Sahil_Dresses.jpg', date: '2024' },
  { name: 'AI & Data Science Workshops', issuer: 'Skill Nation', credentialUrl: '/assets/credentials/Skill_Nation.jpg', date: '2023' },
  { name: 'Workshops Participation Certificate', issuer: 'Various', credentialUrl: '/assets/credentials/certificate.jpg', date: '2023' },
]
