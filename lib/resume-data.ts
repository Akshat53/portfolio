// ATS-Friendly Resume Data Structure
// Optimized for: LinkedIn, Indeed, Google Cloud Talent, Workday, Greenhouse

export const resumeData = {
  personal: {
    name: 'Akshat Kumar Singh',
    title: 'Frontend Engineer',
    email: 'work.iamakshat@gmail.com',
    phone: '+91-9634780846',
    location: 'Noida, India',
    portfolio: 'https://akshat-portfolio-xi.vercel.app',
    github: 'https://github.com/Akshat53',
    linkedin: 'https://linkedin.com/in/akshat53',
  },

  summary:
    'Frontend Engineer with 4+ years building production React, Next.js and TypeScript applications. At SparkTG, built the embeddable WebRTC calling widget used by enterprise clients such as Zomato Nugget and Eternal, and the SparkChat AI chat widget embedded on 100+ client websites with under 500 ms latency and 99.9% uptime. Delivered sparktg.com end to end in Next.js with a 98+ Lighthouse score. Strong in real-time UI (WebRTC, WebSockets), performance, accessibility (WCAG AA) and design systems. Comfortable across the stack with Node.js and PostgreSQL. Open to remote roles.',

  experience: [
    {
      company: 'SparkTG',
      position: 'Frontend Engineer',
      duration: 'February 2025 – Present',
      location: 'Noida, India',
      description: 'AI-Powered Cloud Communication Platform (Cloud Telephony, IVR, AI Voice Bots)',
      achievements: [
        'Built the embeddable WebRTC calling widget used by Zomato Nugget, Eternal and other enterprise clients',
        'Built the SparkChat AI chat widget, embedded on 100+ client websites: Web Components isolation, <500 ms latency, 99.9% uptime',
        'Built sparktg.com end to end in Next.js: full SEO, 98+ Lighthouse score, under 1 s load',
        'Frontend features for the enterprise contact-centre platform serving 500+ clients, in React.js, Next.js and TypeScript',
        'Uses AI tools (Claude Code, Codex) to ship faster',
      ],
      technologies: [
        'React.js',
        'Next.js',
        'TypeScript',
        'WebRTC',
        'Web Components',
        'WebSockets',
        'Tailwind CSS',
        'REST APIs',
      ],
    },
    {
      company: 'Ellemora (Fashion E-commerce)',
      position: 'Full Stack Engineer (Frontend Heavy)',
      duration: 'August 2023 – February 2025',
      location: 'Bareilly, India',
      description: 'E-commerce Platform Development',
      achievements: [
        'Built complete fashion e-commerce platform with React.js and Next.js',
        'Implemented server-side rendering (SSR) and progressive web app (PWA) - 40% SEO improvement',
        'Integrated Stripe payment processing with secure handling',
        'Built responsive UI supporting desktop, tablet, and mobile (320px-2560px)',
        'Achieved 98+ Lighthouse score through optimization',
      ],
      technologies: [
        'Next.js',
        'React.js',
        'Node.js',
        'Strapi CMS',
        'PostgreSQL',
        'Stripe API',
        'Tailwind CSS',
      ],
    },
    {
      company: 'Wipro Technologies',
      position: 'Project Engineer (Frontend Heavy)',
      duration: 'June 2022 – August 2023',
      location: 'Noida, India',
      description: 'Enterprise FinTech Solutions (Frontend & Spring Boot)',
      achievements: [
        'Built frontend components with React.js for enterprise FinTech dashboard at Alight Solutions',
        'Developed Java Spring Boot microservices for backend APIs and data processing',
        'Improved UX by 25-30% through accessibility optimization (WCAG AA compliance)',
        'Built reusable components for large dataset handling',
        'Collaborated in Agile teams with bi-weekly releases',
      ],
      technologies: [
        'React.js',
        'Bootstrap',
        'Java',
        'Spring Boot',
        'REST APIs',
        'PostgreSQL',
        'Jira',
        'Agile',
      ],
    },
  ],

  education: [
    {
      degree: 'Master of Computer Application (MCA)',
      institution: 'Jain University',
      location: 'Bengaluru, India',
      year: '2023-2025',
    },
    {
      degree: 'Bachelor of Computer Application (BCA)',
      institution: 'Invertis University',
      location: 'Bareilly, India',
      year: '2019-2022',
    },
  ],

  certifications: [
    {
      name: 'Microsoft Azure Fundamentals (AZ-900)',
      issuer: 'Microsoft',
      year: '2024',
    },
    {
      name: 'Progressive Web Apps (PWA) - Google Web Fundamentals',
      issuer: 'Google',
      year: '2023',
    },
  ],

  skills: {
    'Frontend Core': ['React.js', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS'],
    'State & Architecture': ['Redux', 'Context API', 'Zustand', 'Custom Hooks', 'Component Architecture', 'Micro Frontends'],
    'Real-Time & APIs': ['WebRTC', 'WebSockets', 'REST APIs', 'GraphQL', 'Axios', 'Fetch API', 'Optimistic Updates'],
    'Performance & Optimization': [
      'Code Splitting',
      'Lazy Loading',
      'Memoization',
      'Virtualization',
      'Bundle Optimization',
      'Image Optimization',
      'Caching Strategies',
    ],
    'UI/UX & Design': [
      'Responsive Design',
      'Accessibility (WCAG AA)',
      'Design Systems',
      'Component Libraries',
      'ShadCN UI',
      'Bootstrap',
      'Figma',
    ],
    'Backend & Databases': ['Node.js', 'Express.js', 'Java (Spring Boot)', 'PostgreSQL', 'MySQL', 'Strapi CMS'],
    'Tools & DevOps': ['Git', 'GitHub', 'Bitbucket', 'CI/CD', 'Jenkins', 'Docker', 'Vercel', 'Agile/Jira'],
    'Web Technologies': ['PWA', 'Service Workers', 'IndexedDB', 'LocalStorage', 'WebWorkers', 'SEO Optimization'],
  },

  projects: [
    {
      name: 'WorkSyncX - Team Collaboration & Sync Platform',
      description: 'Comprehensive team collaboration platform enabling real-time task synchronization, team management, and communication. Full-stack application with React.js frontend and Spring Boot backend supporting concurrent users, real-time updates, and seamless data sync.',
      highlights: [
        'Full-stack architecture (React + Spring Boot)',
        'Real-time task synchronization',
        'Multi-user concurrent support',
        'Team workflows and task assignments',
        'Production-grade implementation',
      ],
      technologies: [
        'React.js',
        'Next.js',
        'TypeScript',
        'Java',
        'Spring Boot',
        'PostgreSQL',
        'REST APIs',
        'WebSockets',
        'Tailwind CSS',
      ],
      link: 'https://github.com/Akshat53/worksyncx-backend',
    },
  ],

  summary_short:
    'Frontend Engineer | React, Next.js, TypeScript | Real-time UI (WebRTC, WebSockets) | 4+ Years',
};

// ATS Keywords (for parsing optimization)
export const atsKeywords = {
  hard_skills: [
    'React.js',
    'Next.js',
    'TypeScript',
    'JavaScript',
    'HTML',
    'CSS',
    'Tailwind',
    'Redux',
    'WebRTC',
    'WebSockets',
    'REST API',
    'GraphQL',
    'Node.js',
    'PostgreSQL',
    'Git',
    'Agile',
  ],
  soft_skills: ['Communication', 'Problem Solving', 'Team Leadership', 'Code Review', 'Mentoring', 'Agile Methodology'],
  industries: ['SaaS', 'FinTech', 'E-commerce', 'Cloud Communication', 'Enterprise Software'],
  achievements: [
    '35% performance improvement',
    '25-30% UX improvement',
    '98+ Lighthouse score',
    '500+ clients',
    '50M+ calls/month',
    '2.4M+ concurrent conversations',
  ],
};
