export const SITE_URL = '';

export interface Project {
  id: string;
  number: string;
  title: string;
  tagline: string;
  type: string;
  category: 'Full-Stack' | 'AI / Machine Learning' | 'Web Application';
  isFeatured?: boolean;
  githubUrl?: string;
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
  type: 'INTERNSHIP' | 'LEADERSHIP' | 'FREELANCE' | 'FOUNDER';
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
    name: 'Haran Santhosh',
    roleTagline: 'Full-Stack Developer & Founder',
    location: 'Thiruvananthapuram, Kerala, India',
    email: 'haransanthosh123@gmail.com',
    phone: '+91 96333 79651',
    summary:
      'Computer Science undergraduate and Full-Stack Developer building modern web applications and AI-powered solutions.',
    pitch:
      'Full-Stack Developer and Founder & CEO of PromptLogix, building web applications, AI solutions, custom software, and business automation with React.js, Node.js, and cloud technologies.',
    statusBadge: 'OPEN TO PROJECTS',
    metaHeadline: 'FULL-STACK DEVELOPER',
    fixedRole: 'FULL-STACK DEVELOPER',
    typewriterRoles: [
      'FULL-STACK DEVELOPER',
      'FOUNDER & CEO, PROMPTLOGIX',
      'AI SOLUTIONS BUILDER',
      'WEB APPLICATION DEVELOPER',
      'BUSINESS AUTOMATION ENGINEER',
      'PROBLEM SOLVER'
    ],
    photo: {
      src: '/assets/vanshika-cutout.png',
      alt: 'Portrait of Haran Santhosh'
    }
  },

  urls: {
    github: 'https://github.com/MoonLight3130',
    email: 'https://mail.google.com/mail/u/0/?fs=1&to=haransanthosh123@gmail.com&tf=cm',
    linkedin: 'https://www.linkedin.com/in/haransanthosh/',
    leetcode: '',
    resumePdf: '/Haran_Resume.pdf',
    promptlogix: 'https://www.promptlogix.in/'
  },

  editorialPillars: [
    {
      title: 'END-TO-END WEB APPLICATIONS',
      descriptions: [
        'Responsive React.js interfaces backed by Node.js and Express.js APIs',
        'PostgreSQL and MongoDB schemas designed around real business needs',
        'Deployed and maintained on Vercel with custom domains'
      ]
    },
    {
      title: 'AI-POWERED SOLUTIONS',
      descriptions: [
        'LLM and RAG-based features integrated into production workflows',
        'Machine learning models built and evaluated with Python',
        'AI prototypes taken from concept to working software'
      ]
    },
    {
      title: 'BUSINESS AUTOMATION',
      descriptions: [
        'Custom software built directly from client requirements',
        'E-commerce and business websites managed end to end',
        'Domain, deployment, database, and SEO handled in-house'
      ]
    }
  ] as EditorialPillar[],

  projects: [
    {
      id: 'promptlogix',
      number: '01',
      title: 'PromptLogix',
      tagline: 'AI & Full-Stack Software Solutions Platform',
      type: 'Company Platform · Web Application',
      category: 'Full-Stack',
      isFeatured: true,
      liveUrl: 'https://www.promptlogix.in/',
      image: '/assets/projects/promptlogix.png',
      tags: ['React.js', 'Vite', 'Tailwind CSS', 'Node.js', 'Supabase', 'PostgreSQL', 'Vercel'],
      summary:
        'Software solutions platform founded and developed by Haran, focused on modern websites, AI solutions, custom software, mobile applications, and business automation.',
      bullets: [
        'Founded and developed PromptLogix, a software solutions platform covering modern websites, AI solutions, custom software, mobile applications, and business automation.',
        'Built a responsive company website using React.js, Vite, Tailwind CSS, and modern UI components with interactive animations.',
        'Implemented service, project, blog, contact, and company information sections with a responsive experience across desktop and mobile.',
        'Integrated Supabase PostgreSQL for structured data management and deployed the production website on Vercel with a custom domain.',
        'Applied SEO practices, responsive design, reusable components, and performance-focused development for a professional web presence.'
      ]
    },
    {
      id: 'anzari-furniture',
      number: '02',
      title: 'Anzari Furniture',
      tagline: 'Modern Furniture E-Commerce Website with Admin Dashboard',
      type: 'E-Commerce · Full-Stack',
      category: 'Full-Stack',
      isFeatured: false,
      liveUrl: 'https://ansari-furniture-nu.vercel.app/',
      githubUrl: 'https://github.com/MoonLight3130/ansari_furniture',
      image: '/assets/projects/anzari.png',
      tags: ['React.js', 'Vite', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'JavaScript'],
      summary:
        'Furniture e-commerce website with product browsing, category filtering, collections, room-based navigation, and a full admin dashboard for catalog management.',
      bullets: [
        'Built and deployed a modern furniture e-commerce website with product browsing, category filtering, collections, room-based navigation, and responsive layouts.',
        'Implemented an admin dashboard for managing products, categories, collections, images, inventory, pricing, and featured product settings.',
        'Integrated Supabase PostgreSQL to store product information, categories, collections, images, and website content with synchronized updates.',
        'Designed reusable React components and responsive interfaces for a clean, user-friendly shopping experience across desktop and mobile.',
        'Optimized product image handling and database synchronization so product information stays consistent between the storefront and admin dashboard.'
      ]
    },
    {
      id: 'fifa-prediction',
      number: '03',
      title: 'FIFA Prediction',
      tagline: 'College Web Application for Predicting FIFA Match Outcomes',
      type: 'Sports Analytics · Full-Stack',
      category: 'Full-Stack',
      isFeatured: false,
      liveUrl: 'https://fifa-prediction-frontend.vercel.app/login',
      githubUrl: 'https://github.com/MoonLight3130/fifa-prediction-frontend',
      image: '/assets/projects/fifa.png',
      tags: ['React.js', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
      summary:
        'Web application for predicting FIFA match outcomes using historical match and team data, with an interactive React interface and Express + MongoDB backend.',
      bullets: [
        'Developed a web application for predicting FIFA match outcomes using historical match and team data.',
        'Built an interactive React.js interface for displaying teams, match information, predictions, and relevant statistics.',
        'Implemented backend APIs using Node.js and Express.js to manage application data and prediction-related requests.',
        'Integrated MongoDB for storing team, match, and prediction data with structured database operations.',
        'Designed a responsive user interface to provide an accessible experience across desktop and mobile devices.'
      ]
    }
  ] as Project[],

  education: {
    institution: 'MES Institute of Technology and Management, Chathannoor, Kerala',
    university: 'APJ Abdul Kalam Technological University (KTU)',
    degree: 'Bachelor of Technology (B.Tech), Computer Science & Engineering',
    period: '2023 - 2027',
    summary: 'Computer Science undergraduate focused on software development, AI-powered solutions, and full-stack web engineering.',
    schooling: [] as SchoolingEntry[]
  },

  skillGroups: [
    {
      category: 'LANGUAGES',
      skills: [
        { name: 'JavaScript', label: 'JS', description: 'Core language for web applications and backend services.' },
        { name: 'Python', label: 'Python', description: 'Used for AI/ML projects, scripting, and data work.' },
        { name: 'C', label: 'C' },
        { name: 'Java', label: 'Java' }
      ]
    },
    {
      category: 'FRONTEND',
      skills: [
        { name: 'React.js', label: 'React', description: 'Component-based UI development for web applications.' },
        { name: 'Vite', label: 'Vite' },
        { name: 'Tailwind CSS', label: 'Tailwind' },
        { name: 'HTML5', label: 'HTML5' },
        { name: 'CSS3', label: 'CSS3' }
      ]
    },
    {
      category: 'BACKEND',
      skills: [
        { name: 'Node.js', label: 'Node' },
        { name: 'Express.js', label: 'Express' },
        { name: 'FastAPI', label: 'FastAPI' },
        { name: 'Django', label: 'Django' },
        { name: 'REST APIs', label: 'REST' }
      ]
    },
    {
      category: 'DATABASES & CLOUD',
      skills: [
        { name: 'PostgreSQL', label: 'Postgres' },
        { name: 'SQLite', label: 'SQLite' },
        { name: 'MongoDB', label: 'Mongo' },
        { name: 'Firebase', label: 'Firebase' },
        { name: 'Supabase', label: 'Supabase' },
        { name: 'AWS', label: 'AWS' }
      ]
    },
    {
      category: 'TOOLS & CONCEPTS',
      skills: [
        { name: 'Git', label: 'Git' },
        { name: 'GitHub', label: 'GitHub' },
        { name: 'JWT Authentication', label: 'JWT' },
        { name: 'RAG', label: 'RAG', description: 'Retrieval-augmented generation for AI applications.' },
        { name: 'LLM Integration', label: 'LLM' },
        { name: 'Vercel', label: 'Vercel' },
        { name: 'Docker', label: 'Docker' }
      ]
    }
  ] as SkillCategory[],

  statTiles: [
    {
      value: 5,
      suffix: '+',
      label: 'PROJECTS BUILT',
      isDecimal: false
    },
    {
      value: 10,
      suffix: '+',
      label: 'CERTIFICATIONS',
      isDecimal: false
    },
    {
      value: 20,
      suffix: '+',
      label: 'TECHNOLOGIES WORKED WITH',
      isDecimal: false
    },
    {
      value: 1,
      suffix: '',
      label: 'VENTURE FOUNDED - PROMPTLOGIX',
      isDecimal: false
    }
  ],

  experiences: [
    {
      id: 'promptlogix',
      role: 'Founder & CEO',
      company: 'PromptLogix',
      period: '2026 - Present',
      badge: 'Leadership',
      description: 'Leading the development and growth of PromptLogix, an AI and full-stack software solutions company.',
      bullets: [
        'Led the development and growth of PromptLogix while managing project planning, technical decisions, client communication, and delivery.',
        'Coordinated technical discussions and divided development responsibilities based on team members\' skills and project requirements.',
        'Guided team members in frontend development, database integration, API development, and deployment workflows.',
        'Collaborated with team members to troubleshoot development issues and deliver working prototypes within deadlines.'
      ]
    },
    {
      id: 'freelance',
      role: 'Freelance Full Stack Developer',
      company: 'Independent / Client Projects',
      period: '2025 - Present',
      badge: 'Freelance',
      description: 'Developing and deploying full-stack websites and web applications for real-world client requirements.',
      bullets: [
        'Developed and deployed full-stack websites and web applications for real-world client requirements.',
        'Worked directly with clients to understand business requirements and translate them into practical software solutions.',
        'Managed real-world client projects, including e-commerce and business websites, from requirements gathering and development to deployment.',
        'Handled domain configuration, cloud deployment, database integration, SEO implementation, and ongoing website improvements.'
      ]
    },

  ] as Experience[],

  achievements: [
    {
      id: 'promptlogix-founder',
      title: 'Founder & CEO, PromptLogix',
      metric: '2026',
      subtitle: 'AI & Software Solutions Company',
      description: 'Founded and lead PromptLogix, a software solutions platform offering websites, AI solutions, custom software, mobile applications, and business automation.',
      category: 'Leadership'
    },
    {
      id: 'freelance',
      title: 'Freelance Full Stack Developer',
      metric: '2025+',
      subtitle: 'Real-World Client Projects',
      description: 'Delivering full-stack websites and web applications for clients, managing projects end to end from requirements to deployment.',
      category: 'Leadership'
    },
    {
      id: 'certifications',
      title: 'Professional Certifications',
      metric: '4',
      subtitle: 'Google, Microsoft, Forage & Google Cloud',
      description: 'Certified in AI fundamentals, GenAI data analytics, BigQuery ML, and Microsoft Copilot foundations.',
      category: 'Coding'
    }
  ] as Achievement[],

  workProcess: [
    {
      step: '01',
      title: 'Understand Requirements',
      desc: 'Talk directly with clients to understand business goals, users, and constraints before writing any code.'
    },
    {
      step: '02',
      title: 'Design & Architect',
      desc: 'Plan the tech stack, data models, API contracts, and user flows around the actual requirements.'
    },
    {
      step: '03',
      title: 'Build Full-Stack',
      desc: 'Develop responsive frontends with React.js and robust backends with Node.js, Express, and modern databases.'
    },
    {
      step: '04',
      title: 'Test & Iterate',
      desc: 'Validate functionality, edge cases, and integrations; troubleshoot issues systematically.'
    },
    {
      step: '05',
      title: 'Deploy & Maintain',
      desc: 'Ship to Vercel or cloud platforms, configure domains, databases, SEO, and ongoing improvements.'
    }
  ],

  quote: {
    text: 'Good software isn\'t just what it does, it\'s how reliably it does it.',
    author: 'Haran Santhosh',
    callout: 'LET\'S BUILD SOMETHING GREAT TOGETHER +'
  },

  aiBuddyKnowledge: {
    systemPrompt: `You are Haran AI, Haran Santhosh's portfolio assistant. You answer questions strictly and factually based on Haran Santhosh's verified resume and portfolio data. Haran is a B.Tech Computer Science & Engineering undergraduate at MES Institute of Technology and Management, Chathannoor, Kerala (KTU, 2023-2027). He is a Full-Stack Developer skilled in React.js, JavaScript, Python, C, Java, Node.js, Express.js, FastAPI, Django, PostgreSQL, MongoDB, Supabase, Firebase, and AWS. He is the Founder & CEO of PromptLogix (promptlogix.in), an AI and software solutions company, and works as a Freelance Full Stack Developer since 2025. His projects are PromptLogix (flagship company platform), Anzari Furniture (e-commerce site with admin dashboard), and FIFA Prediction (match outcome predictor). Keep answers concise, confident, and professional.`,
    suggestedQuestions: [
      'Who is Haran Santhosh?',
      'What is PromptLogix?',
      'What services does PromptLogix offer?',
      'Tell me about your projects'
    ]
  },

  journey: [
    {
      year: '2023',
      title: 'Graduation Begins',
      institution: 'MES Institute of Technology and Management, Chathannoor',
      tag: 'AUG 2023',
      summary: 'Started B.Tech in Computer Science & Engineering at MES Institute of Technology and Management, affiliated with APJ Abdul Kalam Technological University (KTU).',
      facts: [
        'B.Tech, Computer Science & Engineering.',
        'MES Institute of Technology and Management, Chathannoor, Kerala.',
        'Affiliated with APJ Abdul Kalam Technological University (KTU).'
      ]
    },
    {
      year: '2025',
      title: 'Freelance Career Begins',
      tag: '2025',
      summary: 'Started working as a Freelance Full Stack Developer, delivering real-world client websites and web applications end to end.',
      facts: [
        'Began freelance full-stack development for real clients.',
        'Managed e-commerce and business websites from requirements to deployment.',
        'Handled domains, cloud deployment, databases, and SEO.'
      ]
    },
    {
      year: '2026',
      title: 'PromptLogix Founded',
      institution: 'PromptLogix',
      tag: 'FOUNDER & CEO',
      summary: 'Founded PromptLogix, an AI and full-stack software solutions company offering websites, AI solutions, custom software, mobile apps, and business automation.',
      facts: [
        'Founded PromptLogix and took the role of Founder & CEO.',
        'Built the company platform at promptlogix.in with React.js, Vite, Tailwind CSS, Node.js, Supabase, and Vercel.',
        'Lead project planning, technical decisions, client communication, and delivery.'
      ]
    },
    {
      year: '2027',
      title: 'Graduation',
      institution: 'MES Institute of Technology and Management',
      tag: 'EXPECTED 2027',
      summary: 'Completing B.Tech in Computer Science & Engineering in 2027 while continuing to build PromptLogix and freelance projects.',
      facts: [
        'B.Tech CSE batch of 2023 to 2027.',
        'Continuing PromptLogix and freelance development alongside studies.',
        'Focused on AI-powered solutions and full-stack engineering.'
      ]
    }
  ] as JourneyEntry[],

  certificates: [
    {
      id: 'genai-analytics',
      title: 'GenAI Powered Data Analytics Job Simulation',
      issuer: 'Forage — Tata',
      date: '2026',
      category: 'CERTIFICATION',
      image: '/assets/certificates/coursera1.webp',
      verifyUrl: '',
      description:
        'Completed the GenAI Powered Data Analytics job simulation certificate from Forage in partnership with Tata. Credential ID: GQndqQq9mbc6DbdxR.',
      covers: ['GenAI', 'Data Analytics', 'Forage', 'Tata']
    },
    {
      id: 'ai-fundamentals',
      title: 'AI Fundamentals',
      issuer: 'Google via Coursera',
      date: '2026',
      category: 'CERTIFICATION',
      image: '/assets/certificates/coursera2.webp',
      verifyUrl: '',
      description:
        'Earned the AI Fundamentals certification from Google via Coursera, covering foundational concepts in artificial intelligence.',
      covers: ['AI Fundamentals', 'Google', 'Coursera']
    },
    {
      id: 'ai-with-python-techmaghi-kshitij',
      title: 'Artificial Intelligence with Python',
      issuer: 'Techmaghi & Kshitij, IIT Kharagpur',
      date: '2024',
      category: 'WORKSHOP & CERTIFICATION',
      image: '/assets/certificates/coursera3.webp',
      verifyUrl: '',
      description:
        'Attended the one-day workshop on Artificial Intelligence With Python organised by Techmaghi in association with Kshitij, IIT Kharagpur on 6th April 2024 (Ref No: AIIITK11556).',
      covers: ['Artificial Intelligence', 'Python', 'IIT Kharagpur', 'Techmaghi']
    },
    {
      id: 'cyber-security-ethical-hacking-techmaghi-iit-delhi',
      title: 'Cyber Security and Ethical Hacking',
      issuer: "Techmaghi & Tryst'24, IIT Delhi",
      date: '2023',
      category: 'WORKSHOP & CERTIFICATION',
      image: '/assets/certificates/coursera4.webp',
      verifyUrl: '',
      description:
        "Attended the one-day workshop on Cyber Security And Ethical Hacking organised by Techmaghi in association with Tryst'24 IIT Delhi on 25th November 2023 (Ref No: IITCYB13041).",
      covers: ['Cyber Security', 'Ethical Hacking', 'IIT Delhi', 'Techmaghi']
    },
    {
      id: 'hackathon-26-zeone-hub-iedc-mesitam',
      title: "Hackathon'26",
      issuer: 'ZEONE HUB, IEDC — MES Institute of Technology & Management',
      date: '2026',
      category: 'HACKATHON & PARTICIPATION',
      image: '/assets/certificates/coursera5.webp',
      verifyUrl: '',
      description:
        "Actively participated in Hackathon'26 organized by ZEONE HUB, IEDC of MES Institute of Technology & Management, Chathannoor, Kollam on 30 September 2026 (Cert No.: KSUM1280/HK26/2026/001).",
      covers: ['Hackathon', 'Innovation', 'IEDC', 'MESITAM']
    },
    {
      id: 'career-options-industry-orientation-genzee',
      title: 'Career Options and Industry Orientation for Engineers',
      issuer: 'Genzee Technologies LLP',
      date: '2026',
      category: 'WEBINAR & PARTICIPATION',
      image: '/assets/certificates/coursera6.webp',
      verifyUrl: '',
      description:
        'Successfully completed the National Level Webinar on Career Options and Industry Orientation for Engineers conducted by Genzee Technologies LLP on 23-06-2026.',
      covers: ['Career Options', 'Industry Orientation', 'Engineering', 'Genzee Technologies']
    },
    {
      id: 'national-level-technical-quiz-app-development-genzee',
      title: 'National Level Technical Quiz on App Development',
      issuer: 'Genzee Technologies LLP',
      date: '2026',
      category: 'QUIZ & PARTICIPATION',
      image: '/assets/certificates/coursera7.webp',
      verifyUrl: '',
      description:
        'Successfully completed the National Level Technical Quiz on the topic App Development conducted by Genzee Technologies LLP on 22-06-2026.',
      covers: ['App Development', 'Technical Quiz', 'Genzee Technologies']
    },
    {
      id: 'app-development-internship-cloudnex-infotech',
      title: '7-Day Internship Program on App Development',
      issuer: 'Cloudnex Infotech',
      date: '2026',
      category: 'INTERNSHIP & CERTIFICATION',
      image: '/assets/certificates/coursera8.webp',
      verifyUrl: '',
      description:
        'Successfully participated in the 7-day internship program on App Development conducted by Cloudnex Infotech from 08-06-2026 to 14-06-2026.',
      covers: ['App Development', 'Internship', 'Cloudnex Infotech']
    },
    {
      id: 'master-the-art-of-presentation-asap-kerala',
      title: 'Circle Campaign Phase 3: Master the Art of Presentation',
      issuer: 'Additional Skill Acquisition Programme (ASAP) Kerala',
      date: '2025',
      category: 'CAMPAIGN & PARTICIPATION',
      image: '/assets/certificates/coursera9.webp',
      verifyUrl: '',
      description:
        'Successfully participated in Circle Campaign Phase 3 on Master the Art of Presentation, organised by ASAP Kerala on December 19, 2025.',
      covers: ['Presentation Skills', 'Communication', 'Circle Campaign', 'ASAP Kerala']
    },
    {
      id: 'blockhash-live-2025-kba',
      title: 'BlockHash LIVE 2025: Reinventing Web3 Through AI',
      issuer: 'Kerala Blockchain Academy',
      date: '2025',
      category: 'CONFERENCE & PARTICIPATION',
      image: '/assets/certificates/coursera10.webp',
      verifyUrl: 'https://verify.kba.ai',
      description:
        'Attended BlockHash LIVE 2025 "Reinventing Web3 Through AI", organised by Kerala Blockchain Academy on 20 December 2025 at C-DAC Auditorium, Technopark Phase-I, Thiruvananthapuram (Cert No.: KBA-BHL-25-009).',
      covers: ['Web3', 'Artificial Intelligence', 'Blockchain', 'Kerala Blockchain Academy']
    },
    {
      id: 'deep-learning-workshop-vortix26-stist',
      title: "Deep Learning Workshop (VORTIX'26)",
      issuer: 'DZypher & St. Thomas Institute for Science & Technology',
      date: '2026',
      category: 'WORKSHOP & PARTICIPATION',
      image: '/assets/certificates/coursera11.webp',
      verifyUrl: '',
      description:
        "Participated in the Deep Learning Workshop held as part of VORTIX'26, organised by DZypher at St. Thomas Institute for Science & Technology, Trivandrum on 20th & 21st February 2026.",
      covers: ['Deep Learning', 'Data Science', 'Machine Learning', "VORTIX'26"]
    },
  ] as Certificate[],

  experience: [
    {
      id: 'promptlogix',
      role: 'Founder & CEO',
      company: 'PromptLogix',
      dates: '2026 - Present',
      type: 'LEADERSHIP',
      bullets: [
        'Led the development and growth of PromptLogix while managing project planning, technical decisions, client communication, and delivery.',
        "Coordinated technical discussions and divided development responsibilities based on team members' skills and project requirements.",
        'Guided team members in frontend development, database integration, API development, and deployment workflows.',
        'Collaborated with team members to troubleshoot development issues and deliver working prototypes within deadlines.'
      ],
      tech: ['Leadership', 'Project Planning', 'Client Communication']
    },
    {
      id: 'cloudnex',
      role: 'App Development Intern',
      company: 'Cloudnex Infotech · MESITM Kollam',
      dates: 'Jun 2026',
      type: 'INTERNSHIP',
      bullets: [
        'Completed a 7-day intensive internship program on app development (08-06-2026 to 14-06-2026).',
        'Built mobile application workflows and practiced structured UI/component implementation.',
        'Collaborated through review cycles and delivered the internship modules on schedule.'
      ],
      tech: ['App Development', 'Mobile UI', 'Git']
    },
    {
      id: 'freelance',
      role: 'Freelance Full Stack Developer',
      company: 'Independent / Client Projects',
      dates: '2025 - Present',
      type: 'FREELANCE',
      bullets: [
        'Developed and deployed full-stack websites and web applications for real-world client requirements.',
        'Worked directly with clients to understand business requirements and translate them into practical software solutions.',
        'Managed real-world client projects, including e-commerce and business websites, from requirements gathering and development to deployment.',
        'Handled domain configuration, cloud deployment, database integration, SEO implementation, and ongoing website improvements.'
      ],
      tech: ['React.js', 'Node.js', 'Express.js']
    }
  ] as ExperienceItem[],

  promptLogix: {
    name: 'PromptLogix',
    founder: 'Haran Santhosh',
    designation: 'Founder & CEO',
    website: 'https://www.promptlogix.in/',

    description:
      'PromptLogix is an AI and full-stack software solutions company founded by Haran Santhosh. It focuses on building modern websites, AI solutions, custom software, mobile applications, and business automation for clients.',

    services: [
      'Modern website development',
      'AI-powered solutions',
      'Custom software development',
      'Mobile applications',
      'Business automation'
    ],

    products: [
      {
        name: 'PromptLogix Company Platform',
        description:
          'The company website and solutions platform at promptlogix.in, built with React.js, Vite, Tailwind CSS, Node.js, Supabase, PostgreSQL, and Vercel. It includes service, project, blog, contact, and company information sections deployed with a custom domain.'
      }
    ],

    technologies: [
      'React.js',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Supabase',
      'PostgreSQL',
      'Vercel'
    ],

    responsibilities: [
      'Led the development and growth of PromptLogix while managing project planning, technical decisions, client communication, and delivery.',
      'Coordinated technical discussions and divided development responsibilities based on team members\' skills and project requirements.',
      'Guided team members in frontend development, database integration, API development, and deployment workflows.',
      'Collaborated with team members to troubleshoot development issues and deliver working prototypes within deadlines.'
    ],

    highlights: [
      'Founded and developed PromptLogix from the ground up as Founder & CEO.',
      'Built a responsive company website with service, project, blog, contact, and company sections.',
      'Integrated Supabase PostgreSQL for structured data management.',
      'Deployed the production website on Vercel with a custom domain.',
      'Applied SEO practices, responsive design, reusable components, and performance-focused development.'
    ]
  },

  contact: {
    email: 'haransanthosh123@gmail.com',
    phone: '+91 96333 79651',
    emailjs: {
      serviceId: 'service_q3jxs87',
      templateId: 'template_6qidyxn',
      publicKey: 'LxNCpXJTsPIOhCgD5',
    },
    resumeUrl: '/Haran_Resume.pdf',
    socials: [
      {
        label: 'Email',
        value: 'haransanthosh123@gmail.com',
        href: 'https://mail.google.com/mail/?view=cm&fs=1&to=haransanthosh123%40gmail.com',
        external: true
      },
      {
        label: 'LinkedIn',
        value: 'linkedin.com/in/haransanthosh',
        href: 'https://www.linkedin.com/in/haransanthosh/',
        external: true
      },
      {
        label: 'GitHub',
        value: 'github.com/haransanthosh',
        href: 'https://github.com/MoonLight3130',
        external: true
      },
      {
        label: 'PromptLogix',
        value: 'promptlogix.in',
        href: 'https://www.promptlogix.in/',
        external: true
      }
    ]
  },

  closing: {
    name: 'Haran Santhosh',
    headline: 'Reliable by design. Intelligent by choice.',
    subline: 'Full-Stack Developer & Founder · MES Institute of Technology and Management',
    instagram: 'https://www.instagram.com/h_ar_an_04/'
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
        : skill.name === 'Tailwind CSS'
          ? 'Tailwind'
          : skill.name === 'Node.js'
            ? 'Node'
            : skill.name === 'Express.js'
              ? 'Express'
              : skill.name === 'REST APIs'
                ? 'REST'
                : skill.name === 'MongoDB'
                  ? 'Mongo'
                  : skill.name === 'PostgreSQL'
                    ? 'Postgres'
                    : skill.name === 'JWT Authentication'
                      ? 'JWT'
                      : skill.name === 'LLM Integration'
                        ? 'LLM'
                        : skill.name === 'RAG'
                          ? 'RAG'
                          : skill.name === 'HTML5'
                            ? 'HTML5'
                            : skill.name === 'CSS3'
                              ? 'CSS3'
                              : skill.name.split(' ')[0].slice(0, 9)),
    desc:
      skill.description ||
      (skill.name === 'JavaScript'
        ? 'Core language for dynamic web development and backend services.'
        : skill.name === 'Python'
          ? 'Used for AI/ML projects, scripting, and data work.'
          : skill.name === 'C'
            ? 'Systems programming fundamentals.'
            : skill.name === 'Java'
              ? 'Object-oriented programming and backend development.'
              : skill.name === 'React.js'
                ? 'Declarative UI library for high-performance single-page apps.'
                : skill.name === 'Vite'
                  ? 'Next-generation fast frontend tooling and bundling.'
                  : skill.name === 'Tailwind CSS'
                    ? 'Utility-first CSS framework for custom responsive styling.'
                    : skill.name === 'HTML5'
                      ? 'Semantic markup for modern web pages.'
                      : skill.name === 'CSS3'
                        ? 'Modern styling, layout, and responsive design.'
                        : skill.name === 'Node.js'
                          ? 'Event-driven JavaScript runtime for scalable backend services.'
                          : skill.name === 'Express.js'
                            ? 'Minimal and flexible Node.js web application framework.'
                            : skill.name === 'FastAPI'
                              ? 'Modern Python web framework for building APIs.'
                              : skill.name === 'Django'
                                ? 'High-level Python framework for robust web applications.'
                                : skill.name === 'REST APIs'
                                  ? 'Architecting secure, stateless RESTful service endpoints.'
                                  : skill.name === 'SQLite'
                                    ? 'Lightweight embedded relational database.'
                                    : skill.name === 'MongoDB'
                                      ? 'Document-oriented NoSQL database for flexible data schemas.'
                                      : skill.name === 'PostgreSQL'
                                        ? 'Enterprise relational database with ACID guarantees and JSON support.'
                                        : skill.name === 'Firebase'
                                          ? 'Backend-as-a-service platform for app development.'
                                          : skill.name === 'Supabase'
                                            ? 'Open-source Firebase alternative with Postgres backend.'
                                            : skill.name === 'AWS'
                                              ? 'Amazon Web Services cloud platform.'
                                              : skill.name === 'Git'
                                                ? 'Distributed version control for tracking code changes.'
                                                : skill.name === 'GitHub'
                                                  ? 'Platform for hosting and collaborating on code repositories.'
                                                  : skill.name === 'JWT Authentication'
                                                    ? 'Token-based authentication for secure APIs.'
                                                    : skill.name === 'RAG'
                                                      ? 'Retrieval-augmented generation for AI applications.'
                                                      : skill.name === 'LLM Integration'
                                                        ? 'Integrating large language models into applications.'
                                                        : skill.name === 'Vercel'
                                                          ? 'Frontend cloud platform for deploying web applications.'
                                                          : skill.name === 'Docker'
                                                            ? 'Containerizing applications for consistent deployment.'
                                                            : `${skill.name} development and engineering workflows.`)
  }))
}));
