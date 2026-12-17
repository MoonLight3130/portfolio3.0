export const SITE_URL = 'https://vanshika-portfolio-hntx.onrender.com';

export interface Project {
  id: string;
  number: string;
  title: string;
  tagline: string;
  type: string;
  category: 'Full-Stack' | 'AI / Machine Learning' | 'Web Application';
  isFeatured?: boolean;
  githubUrl: string;
  liveUrl?: string;
  liveTooltip?: string;
  image: string;
  imageWebp?: string;
  tags: string[];
  summary: string;
  bullets: string[];
  architectureBreakdown?: {
    roles: string[];
    llmLogic: string;
    concurrencyProtection: string;
    metrics: string[];
  };
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  bullets: string[];
  badge?: string;
}

export interface Achievement {
  id: string;
  title: string;
  metric: string;
  subtitle: string;
  description: string;
  category: 'Coding' | 'Hackathon' | 'Leadership' | 'Sports';
  proofUrl?: string;
}

export interface Skill {
  name: string;
  label?: string;
  description?: string;
  highlight?: boolean;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export interface SchoolingEntry {
  level: string;
  institution?: string;
  board: string;
  year: string;
  score: string;
}

export interface JourneyEntry {
  year: string;
  title: string;
  institution?: string;
  board?: string;
  score?: string;
  scoreLabel?: string;
  tag?: string;
  summary: string;
  facts: [string, string, string];
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: string;
  image: string;
  verifyUrl: string;
  description: string;
  covers: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  type: 'INTERNSHIP' | 'LEADERSHIP';
  dates: string;
  bullets: string[];
  tech: string[];
}

export interface EditorialPillar {
  title: string;
  descriptions: string[];
}

export const portfolioConfig = {
  personal: {
    name: 'Vanshika Motwani',
    roleTagline: 'Full-Stack Developer',
    location: 'India',
    email: 'vanshikamotwani120031@gmail.com',
    phone: '+91-8077570047',
    summary:
      'Computer Science undergraduate at VIT Bhopal (CGPA 9.15/10, graduating 2027) with hands-on experience testing and validating full-stack applications: API, integration, functional and edge-case testing across REST APIs, MongoDB and PostgreSQL backends. Strong foundations in OOP, DSA and debugging; comfortable in Linux and Git workflows. Solved 300+ DSA problems on LeetCode.',
    pitch:
      'Full-Stack Developer who integrates AI into reliable, production-style products (LLM features with retry + fallback logic, ML pipelines with explainability).',
    statusBadge: 'OPEN TO INTERNSHIPS +',
    metaHeadline: 'FULL-STACK DEVELOPER / VIT BHOPAL',
    fixedRole: 'FULL-STACK DEVELOPER',
    typewriterRoles: [
      'FULL-STACK DEVELOPER',
      'MERN STACK DEVELOPER',
      'BACKEND & API BUILDER',
      'AI INTEGRATOR',
      'TESTING-MINDED ENGINEER',
      'PROBLEM SOLVER'
    ],
    photo: {
      src: '/assets/vanshika-cutout.png',
      alt: 'Portrait of Vanshika Motwani'
    }
  },

  urls: {
    github: 'https://github.com/vanshiiii11',
    linkedin: 'https://www.linkedin.com/in/vanshika-motwani-2834b632b/',
    leetcode: 'https://leetcode.com/u/vanshikamotwani/',
    resumePdf: '/Vanshika_Motwani_Resume.pdf',
    vitalisGithub: 'https://github.com/vanshiiii11/Vitalis',
    vitalisLive: 'https://vitalis-2ctc9y6na-vanshika23bce10036-1174s-projects.vercel.app/',
    hisaab360Github: 'https://github.com/vanshiiii11/Hisaab360',
    hisaab360Live: 'https://hisaab360.vercel.app/',
    potholeGithub: 'https://github.com/vanshiiii11/pothole-detection',
    potholeLive: 'https://pothole-detection-pgsq.onrender.com/',
    buildoraGithub: 'https://github.com/vanshiiii11/Buildora',
    buildoraLive: 'https://buildora-ten.vercel.app/',
    parkinsonsGithub: 'https://github.com/vanshiiii11/Parkinson-Disease-detection',
    hackerrankProof: '[ADD LINK]',
    healthhackProof: '[ADD LINK]'
  },

  editorialPillars: [
    {
      title: 'CLEAN BACKEND ARCHITECTURE',
      descriptions: [
        'Role-based REST APIs built with Node.js, Express and Prisma',
        'PostgreSQL schemas designed for consistent data',
        'Database-level constraints that prevent double-bookings'
      ]
    },
    {
      title: 'TESTED, FAULT-TOLERANT APIS',
      descriptions: [
        'API, integration and edge-case testing before release',
        'Retry logic backed by deterministic fallbacks',
        'Concurrent scenarios and failure paths validated'
      ]
    },
    {
      title: 'AI THAT SHIPS',
      descriptions: [
        'LLM-generated visit summaries inside a real workflow',
        'ML pipelines made explainable with SHAP and LIME',
        'AI prototypes taken to production-style reliability'
      ]
    }
  ] as EditorialPillar[],

  projects: [
    {
      id: 'vitalis',
      number: '01',
      title: 'Vitalis',
      tagline: 'Full-Stack Telemedicine & Clinical Appointment System with Fail-Safe LLM Summaries',
      type: 'Telemedicine & Clinical Operations',
      category: 'Full-Stack',
      isFeatured: true,
      githubUrl: 'https://github.com/vanshiiii11/Vitalis',
      liveUrl: 'https://vitalis-2ctc9y6na-vanshika23bce10036-1174s-projects.vercel.app/',
      image: '/assets/projects/vitalis.png',
      imageWebp: '/assets/projects/vitalis.webp',
      tags: ['Node.js', 'Express', 'PostgreSQL', 'Prisma', 'React', 'TypeScript', 'Claude AI', 'Redis'],
      summary:
        'Full-stack appointment and clinical consultation platform with 3 distinct authenticated roles (Patient, Doctor, Admin). Engineered with LLM-generated visit summaries featuring automated retry logic and deterministic fallbacks, backed by database-level unique constraints to eliminate concurrent double-booking vulnerabilities.',
      bullets: [
        'Tri-Role Access Architecture: Strict RBAC separating Patient bookings, Doctor prescription workflows, and Admin oversight via validated REST APIs.',
        'Fault-Tolerant AI Engine: Asynchronous LLM consultation summarizer with exponential retry mechanics and deterministic template fallbacks if LLM latency exceeds SLA thresholds.',
        'Concurrency-Safe Booking: Enforced composite unique constraint (`doctor_id`, `time_slot`) at PostgreSQL level to guarantee zero double-bookings under concurrent race conditions.'
      ],
      architectureBreakdown: {
        roles: ['Patient (Book & Consult)', 'Doctor (Schedules & Notes)', 'Admin (Audit & Metrics)'],
        llmLogic: 'LLM Consultation Digest with automatic 3x exponential retry + deterministic fallback template on timeout.',
        concurrencyProtection: 'PostgreSQL atomic transaction + composite unique constraint on (doctorId, slotTimestamp).',
        metrics: ['Zero Double-Bookings', '100% Fallback SLA', '3 Authenticated Roles']
      }
    },
    {
      id: 'hisaab360',
      number: '02',
      title: 'Hisaab360',
      tagline: 'Wholesale B2B Credit Ledger & Automated Debt Aging Platform',
      type: 'FinTech & B2B Invoicing',
      category: 'Full-Stack',
      isFeatured: false,
      githubUrl: 'https://github.com/vanshiiii11/Hisaab360',
      liveUrl: 'https://hisaab360.vercel.app/',
      image: '/assets/projects/hisaab360.png',
      imageWebp: '/assets/projects/hisaab360.webp',
      tags: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Razorpay', 'Vite', 'PDF Generation'],
      summary:
        'Financial credit-management and ledger platform for wholesale enterprises with 4+ core operational workflows (customer credit lines, invoice issuance, outstanding balance aging, and real-time payment history) across dual Seller and Customer interfaces.',
      bullets: [
        'Dual-Sided Portal: Dedicated perspectives for Wholesalers (credit control, aging analytics) and Retailers (instant balance lookup, statement downloads).',
        'Automated Collection Triggers: Scheduled payment reminder sequences linked with due-date tracking and Razorpay webhook reconciliation.',
        'Reconciliation Precision: Server-validated double-entry transaction posting preventing mismatch errors across partial and bulk settlements.'
      ]
    },
    {
      id: 'pothole-detection',
      number: '03',
      title: 'Pothole Detection',
      tagline: 'Multimodal AI Road Inspection & Pothole Telemetry Dashboard',
      type: 'Computer Vision & Telemetry',
      category: 'AI / Machine Learning',
      isFeatured: false,
      githubUrl: 'https://github.com/vanshiiii11/pothole-detection',
      liveUrl: 'https://pothole-detection-pgsq.onrender.com/',
      liveTooltip: 'Hosted on Render free tier — may take ~30s to wake up if idle',
      image: '/assets/projects/pothole.png',
      imageWebp: '/assets/projects/pothole.webp',
      tags: ['Python', 'YOLOv8', 'OpenCV', 'Folium'],
      summary:
        'AI-powered road-damage detection system using YOLOv8 to identify potholes in video footage, paired with GPS metadata extraction and Folium-based map visualization.',
      bullets: [
        'Developed an AI-powered road-damage detection system using YOLOv8 to identify potholes in video footage and support automated road inspection.',
        'Implemented video analysis and detection-result processing to organize identified potholes and present road inspection insights.',
        'Integrated GPS metadata extraction and Folium-based map visualization to display location-aware pothole information and support road maintenance analysis.'
      ]
    },
    {
      id: 'buildora',
      number: '04',
      title: 'Buildora',
      tagline: 'Construction & Home Services Platform with Verified Workforce Management',
      type: 'Construction Tech & Operations',
      category: 'Web Application',
      isFeatured: false,
      githubUrl: 'https://github.com/vanshiiii11/Buildora',
      liveUrl: 'https://buildora-ten.vercel.app/',
      image: '/assets/projects/buildora.png',
      imageWebp: '/assets/projects/buildora.webp',
      tags: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Lucide React', 'Canvas Confetti'],
      summary:
        'Turnkey construction and on-demand home maintenance ecosystem designed around a verified, in-house workforce model, featuring an instant cost engine, AI-style budget estimator, and multi-role operations suite.',
      bullets: [
        'Dynamic Package Builder: Real-time mathematical cost engine dynamically recalculating total investment, labor/material splits, and trade tiers (Basic to Elite).',
        'Quad-Role Architecture: Switchable perspectives spanning Customer (booking & customization), Team Leader (daily site log & safety gear checklists), Ops Manager (dispatch), and Admin (analytics).',
        'Verified Direct-Employed Model: UI workflows replacing open gig marketplaces with dedicated site supervisors and trade-by-trade audit ratings.'
      ]
    },
    {
      id: 'parkinsons-prediction',
      number: '05',
      title: "Parkinson's Disease Prediction",
      tagline: 'End-to-End Biomedical ML Pipeline with Model Explainability (SHAP & LIME)',
      type: 'Healthcare Machine Learning',
      category: 'AI / Machine Learning',
      isFeatured: false,
      githubUrl: 'https://github.com/vanshiiii11/Parkinson-Disease-detection',
      liveUrl: undefined,
      image: '/assets/projects/parkinsons.png',
      imageWebp: '/assets/projects/parkinsons.webp',
      tags: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'SHAP', 'LIME', 'GridSearchCV'],
      summary:
        'Biomedical machine learning diagnostic pipeline evaluating vocal frequency perturbations for early Parkinson’s detection, with comparative classifier benchmarking and global/local feature explainability.',
      bullets: [
        'Pipeline Engineering: Full acoustic feature preprocessing, outlier mitigation, and stratified k-fold splitting with GridSearchCV hyperparameter tuning.',
        'Classifier Benchmarking: Rigorously evaluated Random Forest vs Support Vector Classifier across Precision, Recall, F1-Score, and ROC-AUC curves.',
        'Explainable AI (XAI): Integrated SHAP summary beeswarm plots and LIME localized decision boundaries to surface key vocal acoustic biomarkers.'
      ]
    }
  ] as Project[],

  education: {
    institution: 'Vellore Institute of Technology, Bhopal',
    degree: 'Bachelor of Technology, Computer Science Engineering',
    period: 'Aug 2023 - May 2027',
    cgpa: '9.15 / 10',
    summary: 'Solid foundations in OOP, Data Structures and debugging. Comfortable in Linux and Git workflows.',
    schooling: [
      {
        level: 'CLASS XII (Senior Secondary)',
        institution: 'Holy Public Jr. College',
        board: 'CBSE',
        year: '2022',
        score: '94%'
      },
      {
        level: 'CLASS X (Secondary)',
        board: 'CBSE',
        year: '2020',
        score: '86%'
      }
    ] as SchoolingEntry[]
  },

  skillGroups: [
    {
      category: 'LANGUAGES',
      skills: [
        { name: 'Java', label: 'Java', description: 'Used for data structure practice.' },
        { name: 'Python', label: 'Python', description: "Used for the Pothole Detection and Parkinson's Disease Prediction projects." },
        { name: 'C++', label: 'C++', description: 'Used for data structure practice.' },
        { name: 'JavaScript', label: 'JS' },
        { name: 'TypeScript', label: 'TS' },
        { name: 'SQL', label: 'SQL' }
      ]
    },
    {
      category: 'FRONTEND',
      skills: [
        { name: 'React', label: 'React' },
        { name: 'Vite', label: 'Vite' },
        { name: 'Tailwind CSS', label: 'Tailwind' },
        { name: 'Recharts', label: 'Recharts' }
      ]
    },
    {
      category: 'BACKEND',
      skills: [
        { name: 'Node.js', label: 'Node' },
        { name: 'Express.js', label: 'Express' },
        { name: 'REST APIs', label: 'REST' },
        { name: 'Socket.io', label: 'Socket', description: 'Real-time communication in Node.js applications.' },
        { name: 'Prisma', label: 'Prisma' }
      ]
    },
    {
      category: 'DATABASES',
      skills: [
        { name: 'MongoDB', label: 'Mongo' },
        { name: 'PostgreSQL', label: 'Postgres' },
        { name: 'Firebase', label: 'Firebase', description: 'Cloud database and backend service for web apps.' }
      ]
    },
    {
      category: 'AI / ML',
      skills: [
        { name: 'LLM Integration', label: 'LLM', description: 'Added LLM-powered features with retry logic to my Vitalis project.' },
        { name: 'Scikit-learn', label: 'Sklearn' },
        { name: 'Model Evaluation', label: 'Metrics' },
        { name: 'SHAP', label: 'SHAP' },
        { name: 'LIME', label: 'LIME' },
        { name: 'OpenCV', label: 'OpenCV', description: 'Video and image processing in the Pothole Detection project.' },
        { name: 'YOLOv8', label: 'YOLOv8', description: 'Object detection model used to find potholes in video footage.' }
      ]
    },
    {
      category: 'TESTING',
      skills: [
        { name: 'API Testing', label: 'API' },
        { name: 'Integration Testing', label: 'Integration' },
        { name: 'Functional Testing', label: 'Functional' },
        { name: 'Debugging', label: 'Debug', description: 'Systematic issue resolution across full-stack apps.' }
      ]
    },
    {
      category: 'TOOLS',
      skills: [
        { name: 'Postman', label: 'Postman', description: 'API testing and request debugging.' },
        { name: 'VSCode', label: 'VSCode', description: 'Primary code editor.' },
        { name: 'Git', label: 'Git', description: 'Version control for all my projects.' },
        { name: 'GitHub', label: 'GitHub', description: 'Hosting and collaboration for my repositories.' },
        { name: 'Jupyter', label: 'Jupyter', description: 'Notebooks for ML experiments and analysis.' },
        { name: 'Docker', label: 'Docker', description: 'Containerizing apps for deployment.' }
      ]
    }
  ] as SkillCategory[],

  statTiles: [
    {
      value: 300,
      suffix: '+',
      label: 'DSA PROBLEMS ON LEETCODE',
      isDecimal: false
    },
    {
      value: 9.15,
      suffix: '',
      label: 'CGPA, VIT BHOPAL',
      isDecimal: true
    },
    {
      value: 5,
      suffix: '',
      label: 'PROJECTS BUILT',
      isDecimal: false
    },
    {
      value: 2,
      suffix: '',
      label: 'INTERNSHIPS',
      isDecimal: false
    }
  ],

  experiences: [
    {
      id: 'qskill',
      role: 'Frontend Developer Intern',
      company: 'QSkill',
      period: 'Jun 2026 – Aug 2026',
      badge: 'Internship',
      description: 'Owned frontend application flows and integrated scalable REST APIs using modern React.',
      bullets: [
        'Shipped responsive, production-ready React.js applications maintaining strict visual fidelity across mobile and desktop.',
        'Architected client-side routing, state management, and end-to-end REST API consumption with graceful error boundaries.',
        'Engineered reusable component libraries adhering to clean code standards and structured Git collaborative workflows.'
      ]
    },
    {
      id: 'uptoskills',
      role: 'MERN Stack Intern',
      company: 'UpToSkills',
      period: 'Feb 2026 – May 2026',
      badge: 'Internship',
      description: 'Full-stack engineering across MongoDB, Express, React, and Node.js with a strong focus on API testing.',
      bullets: [
        'Developed RESTful endpoints in Express.js connected to MongoDB, implementing validation middleware for request bodies.',
        'Debugged and validated full-stack integration contracts, executing edge-case tests against unexpected nulls and schema violations.',
        'Refactored frontend data-fetching hooks to handle network latency and optimistic UI updates.'
      ]
    },
    {
      id: 'guesss',
      role: 'Campus Ambassador',
      company: 'GUESSS India',
      period: 'Sep 2025 – Dec 2025',
      badge: 'Leadership',
      description: 'Represented VIT Bhopal for the Global University Entrepreneurial Spirit Students’ Survey.',
      bullets: [
        'Spearheaded university-wide outreach initiatives driving student participation in the international GUESSS research initiative.',
        'Organized digital campaigns and informational sessions highlighting student entrepreneurship data trends.'
      ]
    }
  ] as Experience[],

  achievements: [
    {
      id: 'leetcode',
      title: 'LeetCode Problem Solving',
      metric: '300+',
      subtitle: 'DSA Problems Solved',
      description: 'Consistent focus on Data Structures & Algorithms across Arrays, Trees, Dynamic Programming, Graphs, and Heaps.',
      category: 'Coding',
      proofUrl: 'https://leetcode.com/u/vanshikamotwani/'
    },
    {
      id: 'healthhack',
      title: 'HealthHack 2026 Finalist',
      metric: 'Top 20',
      subtitle: 'From 600+ Teams (2,500+ Participants)',
      description: 'Organized by VIT Bhopal in collaboration with Johns Hopkins University; developed an innovative digital health prototype.',
      category: 'Hackathon',
      proofUrl: '[ADD LINK]'
    },
    {
      id: 'hackerrank',
      title: 'Problem Solving Certification',
      metric: 'Certified',
      subtitle: 'HackerRank Gold Standard',
      description: 'Validated competency in core algorithmic problem solving, time complexity optimization, and data structures.',
      category: 'Coding',
      proofUrl: '[ADD LINK]'
    },
    {
      id: 'sports-clubs',
      title: 'Leadership & Extracurriculars',
      metric: 'Winner & Runner-up',
      subtitle: 'Winner (2024) and Runner-up (2025), Inter-College Football + Core NSS & Meraki Arts',
      description: 'Active contributor to social service via National Service Scheme (NSS Unit) and creative design at Meraki Fine Arts Club.',
      category: 'Leadership'
    }
  ] as Achievement[],

  workProcess: [
    {
      step: '01',
      title: 'Understand & Model',
      desc: 'Deconstruct domain problem, map data relationships, define entity models, and identify race conditions before writing code.'
    },
    {
      step: '02',
      title: 'Design API Contracts',
      desc: 'Specify clean REST endpoints, status codes, payload validations, and authentication guards (RBAC).'
    },
    {
      step: '03',
      title: 'Build Full-Stack',
      desc: 'Develop robust services with TypeScript, Prisma, React, and integrate AI models with defensive prompting.'
    },
    {
      step: '04',
      title: 'Test Edge Cases',
      desc: 'Execute functional and concurrent stress tests: database locks, retry mechanics, network timeouts, and null states.'
    },
    {
      step: '05',
      title: 'Ship & Monitor',
      desc: 'Deploy with Docker and Vercel/Render, configure health checks, environment variables, and telemetry logs.'
    }
  ],

  quote: {
    text: 'Good software isn’t just what it does, it’s how reliably it does it.',
    author: 'Vanshika Motwani',
    callout: 'LET’S BUILD SOMETHING GREAT TOGETHER +'
  },

  aiBuddyKnowledge: {
    systemPrompt: `You are Vanshika's portfolio assistant. You answer questions strictly and factually based on Vanshika Motwani's verified portfolio data. Vanshika is a B.Tech CSE undergraduate at VIT Bhopal (CGPA 9.15/10, graduating 2027) specializing in full-stack web development and AI system integration. Her 5 projects are Vitalis (flagship telemedicine with LLM fallbacks and PostgreSQL concurrency protection), Hisaab360 (B2B wholesale ledger), Pothole Detection (YOLOv8, OpenCV, and Folium), Buildora (construction operations), and Parkinson's Prediction (biomedical ML with SHAP/LIME). Keep answers concise, confident, and professional.`,
    suggestedQuestions: [
      'Tell me about your flagship project Vitalis',
      'How do you design AI features to be fault-tolerant?',
      'What are your primary backend and database skills?',
      'Are you open for summer / fall internships?'
    ]
  },

  journey: [
    {
      year: '2020',
      title: 'Class 10 Completed',
      board: 'CBSE',
      score: '86%',
      scoreLabel: 'Class X score',
      summary: 'Completed Class 10 under CBSE with 86%, building my academic base.',
      facts: [
        'Studied under the CBSE board.',
        'Scored 86% in Class X.',
        'Built the academic base for Science and Computer Science.'
      ]
    },
    {
      year: '2022',
      title: 'Class 12 Completed',
      institution: 'Holy Public Jr. College',
      board: 'CBSE',
      score: '94%',
      scoreLabel: 'Class XII score',
      summary: 'Completed Class 12 at Holy Public Jr. College under CBSE with 94%.',
      facts: [
        'Studied at Holy Public Jr. College.',
        'CBSE board, scored 94% in Class XII.',
        'Completed school and began preparing for engineering entrance exams.'
      ]
    },
    {
      year: '2022–23',
      title: 'JEE Preparation Year',
      summary: 'Took a year to prepare for the JEE entrance exam before starting my B.Tech.',
      facts: [
        'A dedicated preparation year after Class 12.',
        'Focused on JEE-level Physics, Chemistry and Mathematics.',
        'Joined VIT Bhopal in August 2023.'
      ]
    },
    {
      year: '2023',
      title: 'Graduation Begins',
      institution: 'Vellore Institute of Technology, Bhopal',
      tag: 'AUG 2023',
      summary: 'Started my B.Tech in Computer Science Engineering at VIT Bhopal in August 2023.',
      facts: [
        'B.Tech, Computer Science Engineering.',
        'VIT Bhopal, batch of 2023 to 2027.',
        'Started building full-stack projects and practicing DSA.'
      ]
    },
    {
      year: '2027',
      title: 'Graduation Completes',
      institution: 'VIT Bhopal',
      score: '9.15 / 10',
      scoreLabel: 'Current CGPA',
      tag: 'EXPECTED MAY 2027',
      summary: 'Completing my B.Tech in Computer Science Engineering in May 2027, with a current CGPA of 9.15 / 10.',
      facts: [
        'Graduating in May 2027.',
        'Current CGPA: 9.15 / 10.',
        'Solved 300+ DSA problems on LeetCode.'
      ]
    }
  ] as JourneyEntry[],

  certificates: [
    {
      id: 'healthhack',
      title: "HealthHackathon'26, Top 20",
      issuer: 'VIT Bhopal with Johns Hopkins University',
      date: '11 - 12 February 2026',
      category: 'ACHIEVEMENT',
      image: '/assets/certificates/healthhack.webp',
      verifyUrl: '',
      description:
        "Shortlisted in the Top 20 from 600+ teams and 2,500+ participants for the Final Evaluation Round of HealthHackathon'26, organized by VIT Bhopal University with Johns Hopkins University (Whiting School of Engineering). The certificate shown is the Certificate of Participation, recognising enthusiastic participation, commendable contribution, innovation, collaboration and commitment.",
      covers: ['Top 20', 'Hackathon', 'Innovation', 'Collaboration']
    },
    {
      id: 'oracle',
      title: 'Oracle Certified Foundations Associate, Agentic AI',
      issuer: 'Oracle University',
      date: '28 July 2026',
      category: 'CERTIFICATION',
      image: '/assets/certificates/oracle.webp',
      verifyUrl: '',
      description:
        'Recognised by Oracle Corporation as an Agentic AI Certified Foundations Associate. Certificate of Recognition dated 28 July 2026.',
      covers: ['Agentic AI', 'Oracle Certified', 'Foundations']
    },
    {
      id: 'qskill',
      title: 'Frontend Development Internship, QSkill',
      issuer: 'QSkill (SR India)',
      date: '1 May 2026 - 1 July 2026',
      category: 'INTERNSHIP',
      image: '/assets/certificates/qskill.webp',
      verifyUrl: '',
      description:
        'Certificate of Completion for the QSkill On-Site internship program in Front-End Development, from 1 May 2026 to 1 July 2026. Certificate dated 5 July 2026.',
      covers: ['Front-End Development', 'Internship']
    },
    {
      id: 'nptel-marketing',
      title: 'Marketing Analytics',
      issuer: 'NPTEL, IIT Kharagpur',
      date: 'Jan - Apr 2026',
      category: 'COURSE',
      image: '/assets/certificates/nptel-marketing.webp',
      verifyUrl: '',
      description:
        'Elite NPTEL Online Certification for the 12-week course Marketing Analytics, with a consolidated score of 98% (online assignments 24.69/25, proctored exam 73.5/75). Funded by the MoE, Govt. of India.',
      covers: ['Marketing Analytics', '98%', 'Elite', '12 weeks']
    },
    {
      id: 'nptel-ml',
      title: 'Introduction to Machine Learning',
      issuer: 'NPTEL, IIT Madras',
      date: 'Jan - Apr 2025',
      category: 'COURSE',
      image: '/assets/certificates/nptel-ml.webp',
      verifyUrl: '',
      description:
        'Elite NPTEL Online Certification for the 12-week course Introduction to Machine Learning, with a consolidated score of 77% (online assignments 23.06/25, proctored exam 53.63/75). Funded by the MoE, Govt. of India.',
      covers: ['Machine Learning', '77%', 'Elite', '12 weeks']
    },
    {
      id: 'hackerrank-ps',
      title: 'Problem Solving (Basic), HackerRank',
      issuer: 'HackerRank',
      date: '5 May 2024',
      category: 'CERTIFICATION',
      image: '/assets/certificates/hackerrank-ps.webp',
      verifyUrl: '',
      description:
        'Certificate of Accomplishment for passing the HackerRank skill certification test in Problem Solving (Basic), earned on 5 May 2024.',
      covers: ['Problem Solving', 'Algorithms']
    },
    {
      id: 'hackerrank-python',
      title: 'Python (Basic), HackerRank',
      issuer: 'HackerRank',
      date: '7 May 2024',
      category: 'CERTIFICATION',
      image: '/assets/certificates/hackerrank-python.webp',
      verifyUrl: '',
      description:
        'Certificate of Accomplishment for passing the HackerRank skill certification test in Python (Basic), earned on 7 May 2024.',
      covers: ['Python']
    },
    {
      id: 'adviitya24',
      title: "AdVITya'24 Sports Fest, Football",
      issuer: 'VIT Bhopal University',
      date: '12 - 15 February 2024',
      category: 'ACHIEVEMENT',
      image: '/assets/certificates/adviitya24.webp',
      verifyUrl: '',
      description:
        "Certificate of Achievement for securing the Winner position in the Football competition at AdVITya'24 Sports Fest, held at VIT Bhopal University from 12 to 15 February 2024.",
      covers: ['Football', 'Winner', 'Sports fest']
    },
    {
      id: 'adviitya25',
      title: "AdVITya'25 Sports Fest, Women's Football",
      issuer: 'VIT Bhopal University',
      date: '10 - 14 February 2025',
      category: 'ACHIEVEMENT',
      image: '/assets/certificates/adviitya25.webp',
      verifyUrl: '',
      description:
        "Certificate of Achievement for securing the Runner-up position in the Women's Football competition at AdVITya'25 Sports Fest, held at VIT Bhopal University from 10 to 14 February 2025.",
      covers: ["Women's Football", 'Runner-up', 'Sports fest']
    },
    {
      id: 'nss',
      title: 'Youth for MY Bharat, NSS Special Camp',
      issuer: 'NSS Unit, VIT Bhopal University',
      date: '24 - 30 January 2025',
      category: 'SERVICE',
      image: '/assets/certificates/nss.webp',
      verifyUrl: '',
      description:
        "Participated in the 7-day Special Camp 'Youth for MY Bharat', organized by the NSS Unit of VIT Bhopal University at Jafarabad, Tehsil Ashta, District Sehore, Madhya Pradesh.",
      covers: ['National Service Scheme', 'Community service', 'Youth engagement']
    }
  ] as Certificate[],

  experience: [
    {
      id: 'qskill',
      role: 'Frontend Developer Intern',
      company: 'QSkill',
      type: 'INTERNSHIP',
      dates: 'May 2026 - Jul 2026',
      bullets: [
        'Developed and shipped responsive React.js applications, owning end-to-end integration of REST APIs and client-side routing.',
        'Independently built reusable UI components through Git-based workflows.'
      ],
      tech: ['React.js', 'REST APIs', 'Git', 'GitHub']
    },
    {
      id: 'uptoskills',
      role: 'MERN Stack Intern',
      company: 'UpToSkills',
      type: 'INTERNSHIP',
      dates: 'Feb 2026 - May 2026',
      bullets: [
        'Built and debugged full-stack applications using MongoDB, Express.js, React.js and Node.js, developing RESTful APIs and resolving application issues systematically.',
        'Tested frontend and backend integrations across functional scenarios, validating API responses, edge cases and application behavior for reliable releases.'
      ],
      tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'REST APIs']
    },
    {
      id: 'guesss',
      role: 'Campus Ambassador',
      company: 'GUESSS India',
      type: 'LEADERSHIP',
      dates: 'Sep 2025 - Dec 2025',
      bullets: [
        'Represented VIT Bhopal for the GUESSS India entrepreneurship survey, supporting student participation and campus outreach.'
      ],
      tech: ['Outreach', 'Student engagement']
    }
  ] as ExperienceItem[],

  contact: {
    email: 'vanshikamotwani120031@gmail.com',
    formspreeId: 'xpprrozo',
    resumeUrl: '/Vanshika_Motwani_Resume.pdf',
    socials: [
      {
        label: 'Email',
        value: 'vanshikamotwani120031@gmail.com',
        href: 'https://mail.google.com/mail/?view=cm&fs=1&to=vanshikamotwani120031%40gmail.com',
        external: true
      },
      {
        label: 'LinkedIn',
        value: 'linkedin.com/in/vanshika-motwani-2834b632b',
        href: 'https://www.linkedin.com/in/vanshika-motwani-2834b632b/',
        external: true
      },
      {
        label: 'GitHub',
        value: 'github.com/vanshiiii11',
        href: 'https://github.com/vanshiiii11',
        external: true
      },
      {
        label: 'LeetCode',
        value: 'leetcode.com/u/vanshikamotwani',
        href: 'https://leetcode.com/u/vanshikamotwani/',
        external: true
      }
    ]
  },

  closing: {
    name: 'Vanshika Motwani',
    headline: 'Reliable by design. Intelligent by choice.',
    subline: 'Full-Stack Developer · VIT Bhopal',
    instagram: 'https://www.instagram.com/vanshiiii_11/?hl=en'
  }
};

export const skillCategories = portfolioConfig.skillGroups.map((group) => ({
  name: group.category,
  skills: group.skills.map((skill) => ({
    name: skill.name,
    label:
      skill.label ||
      (skill.name === 'JavaScript'
        ? 'JS'
        : skill.name === 'TypeScript'
        ? 'TS'
        : skill.name === 'Tailwind CSS'
        ? 'Tailwind'
        : skill.name === 'Node.js'
        ? 'Node'
        : skill.name === 'Express.js'
        ? 'Express'
        : skill.name === 'REST APIs'
        ? 'REST'
        : skill.name === 'Socket.io'
        ? 'Socket'
        : skill.name === 'MongoDB'
        ? 'Mongo'
        : skill.name === 'PostgreSQL'
        ? 'Postgres'
        : skill.name === 'LLM Integration'
        ? 'LLM'
        : skill.name === 'Scikit-learn'
        ? 'Sklearn'
        : skill.name === 'Model Evaluation'
        ? 'Metrics'
        : skill.name === 'API Testing'
        ? 'API'
        : skill.name === 'Integration Testing'
        ? 'Integration'
        : skill.name === 'Functional Testing'
        ? 'Functional'
        : skill.name === 'Debugging'
        ? 'Debug'
        : skill.name.split(' ')[0].slice(0, 9)),
    desc:
      skill.description ||
      (skill.name === 'Python'
        ? 'Used for general scripting, backend, and machine learning.'
        : skill.name === 'JavaScript'
        ? 'Core language for dynamic web development and UI scripting.'
        : skill.name === 'TypeScript'
        ? 'Typed JavaScript ensuring scalability and maintainability.'
        : skill.name === 'SQL'
        ? 'Structured querying and relational schema management.'
        : skill.name === 'React'
        ? 'Declarative UI library for high-performance single-page apps.'
        : skill.name === 'Vite'
        ? 'Next-generation fast frontend tooling and bundling.'
        : skill.name === 'Tailwind CSS'
        ? 'Utility-first CSS framework for custom responsive styling.'
        : skill.name === 'Recharts'
        ? 'Composable SVG charting library for React dashboards.'
        : skill.name === 'Node.js'
        ? 'Event-driven JavaScript runtime for scalable backend services.'
        : skill.name === 'Express.js'
        ? 'Minimal and flexible Node.js web application framework.'
        : skill.name === 'REST APIs'
        ? 'Architecting secure, stateless RESTful service endpoints.'
        : skill.name === 'Prisma'
        ? 'Next-generation ORM for type-safe database queries and migrations.'
        : skill.name === 'MongoDB'
        ? 'Document-oriented NoSQL database for flexible data schemas.'
        : skill.name === 'PostgreSQL'
        ? 'Enterprise relational database with ACID guarantees and JSON support.'
        : skill.name === 'Scikit-learn'
        ? 'Machine learning library for predictive modeling and analysis.'
        : skill.name === 'Model Evaluation'
        ? 'Comparative benchmarking: Precision, Recall, F1, and ROC-AUC.'
        : skill.name === 'SHAP'
        ? 'Game-theoretic explainable AI approach to explain model outputs.'
        : skill.name === 'LIME'
        ? 'Local interpretable model-agnostic explanations for ML models.'
        : skill.name === 'API Testing'
        ? 'Validating endpoint contracts, response codes, and payloads.'
        : skill.name === 'Integration Testing'
        ? 'Testing cross-service data flows and database persistence.'
        : skill.name === 'Functional Testing'
        ? 'End-to-end verification of user and system functionality.'
        : `${skill.name} development and engineering workflows.`)
  }))
}));

