export const profile = {
  name: 'Tarek Gousmi',
  role: 'Full-Stack Web Developer (Laravel & React & Flutter )',
  location: 'Algiers, Algeria',
  github: 'https://github.com/trk00t',
  email: 'trk010tgtek@gmail.com',
  whatsappUrl: 'https://wa.me/213780323128',
  whatsappDisplay: '+213 780 323 128',
  cvUrl: './assets/cv.pdf',
}

export const navItems = [
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

export const heroCapabilities = [
  {
    label: 'Backend Core',
    value: 'Laravel 13 & PHP 8.4',
  },
  {
    label: 'Admin Systems',
    value: 'Filament Backoffices',
  },
  {
    label: 'Frontend Stack',
    value: 'React & Tailwind CSS',
  },
  {
    label: 'Payment Rails',
    value: 'Chargily Pay v2 & Global',
  },
]

export const flagshipProject = {
  id: 'trivodz',
  title: 'TrivoDZ',
  badge: 'Flagship Platform',
  liveUrl: 'https://trivodz.com',
  displayUrl: 'trivodz.com',
  image: './assets/projects/trivodz.jpg',
  summary:
    'Full-stack digital software license & subscription e-commerce platform for the Algerian market, also engineered as a managed white-label Store-as-a-Service system.',
  highlights: [
    'Automated instant key & subscription delivery',
    'Filament admin panel for orders, stock & tenants',
    'Percentage-based influencer affiliate tracking',
    'Automated PDF invoicing via DomPDF',
    'Transactional emails powered by Resend',
    'Chargily Pay v2 (Edahabia), Google Pay & Apple Pay',
  ],
  architecture: [
    {
      step: '01',
      title: 'Checkout & Payments',
      detail: 'Chargily Pay v2 (Edahabia), Google Pay, Apple Pay',
    },
    {
      step: '02',
      title: 'Automated Fulfillment',
      detail: 'Instant license key & subscription provisioning',
    },
    {
      step: '03',
      title: 'Invoicing & Resend',
      detail: 'Automated DomPDF receipts and transactional emails',
    },
    {
      step: '04',
      title: 'Filament & Affiliates',
      detail: 'White-label store ops & percentage commission tracking',
    },
  ],
  stack: ['PHP 8.4', 'Laravel 13', 'MariaDB', 'Filament', 'Tailwind CSS', 'Alpine.js', 'cPanel'],
}

export const secondaryProjects = [
  {
    id: 'rushd',
    title: 'Rushd / رشد',
    subtitle: 'Web & Android Ecosystem',
    liveUrl: 'https://medad-roshd.web.app/',
    displayUrl: 'medad-roshd.web.app/',
    image: './assets/projects/rushd.jpg',
    description:
      'Cross-platform productivity and educational web & Android ecosystem built for real-time synchronization and structured learner workflows.',
    stack: ['React', 'Tailwind CSS', 'Firebase (Firestore)', 'Clerk Auth'],
  },
  {
    id: 'ai-job-board',
    title: 'AI-Powered Job Board & Backoffice',
    subtitle: 'Recruitment & AI Evaluation',
    liveUrl: null,
    displayUrl: null,
    image: './assets/projects/job-board.png',
    description:
      'Recruitment platform with Gemini API resume evaluation and an admin backoffice implementing soft-delete data integrity for auditable hiring pipelines.',
    stack: ['Laravel', 'PHP', 'MySQL/MariaDB', 'Gemini API', 'Tailwind CSS'],
  },
  {
    id: 'open-day',
    title: 'Open Day Event Registration',
    subtitle: 'Event Conversion Web App',
    liveUrl: null,
    displayUrl: null,
    image: './assets/projects/open-day.png',
    description:
      'High-conversion event registration web app built for university tech club events with fast mobile onboarding and clean attendee capture.',
    stack: ['React', 'Tailwind CSS'],
  },
]

export const skillGroups = [
  {
    id: 'backend',
    title: 'Backend & Databases',
    icon: 'database',
    skills: [
      'PHP 8.4',
      'Laravel 11 & 13',
      'Filament',
      'MariaDB',
      'MySQL',
      'RESTful APIs',
      'Eloquent ORM',
      'Firebase',
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'code',
    skills: [
      'React',
      'JavaScript (ES6+)',
      'Tailwind CSS',
      'Alpine.js',
      'HTML5',
      'CSS3',
    ],
  },
  {
    id: 'payments-ops',
    title: 'Payments, Auth & Deployment',
    icon: 'payments',
    skills: [
      'Chargily Pay v2 (Edahabia)',
      'Google Pay',
      'Apple Pay',
      'Clerk',
      'DomPDF',
      'Resend',
      'Git/GitHub',
      'cPanel',
    ],
  },
]

export const skillColors = {
  'PHP 8.4': '#8892BF',
  'Laravel 11 & 13': '#FF2D20',
  Filament: '#F59E0B',
  MariaDB: '#E7A35A',
  MySQL: '#5B9BD5',
  'RESTful APIs': '#34D399',
  'Eloquent ORM': '#F87171',
  Firebase: '#FFCA28',
  React: '#61DAFB',
  'JavaScript (ES6+)': '#F7DF1E',
  'Tailwind CSS': '#38BDF8',
  'Alpine.js': '#77C1D2',
  HTML5: '#E34F26',
  CSS3: '#3B82F6',
  'Chargily Pay v2 (Edahabia)': '#EAB308',
  'Google Pay': '#4285F4',
  'Apple Pay': '#E5E7EB',
  Clerk: '#8B5CF6',
  DomPDF: '#EF4444',
  Resend: '#F8FAFC',
  'Git/GitHub': '#F05032',
  cPanel: '#FF6C2C',
}

export const skillUsage = {
  'PHP 8.4': 'TrivoDZ Flagship · White-Label Store-as-a-Service Core',
  'Laravel 11 & 13': 'TrivoDZ · AI-Powered Job Board · Custom Backoffices',
  Filament: 'TrivoDZ · Multi-Tenant Admin, Orders & Affiliate Operations',
  MariaDB: 'TrivoDZ & Job Board · Transactional Relational Storage',
  MySQL: 'AI-Powered Job Board · Structured Recruitment Pipelines',
  'RESTful APIs': 'Payment Webhooks, Checkout Flows & Decoupled Clients',
  'Eloquent ORM': 'Domain Modeling, Scopes & Soft-Delete Data Integrity',
  Firebase: 'Rushd / رشد · Real-Time Firestore Sync Across Web & Android',
  React: 'Rushd / رشد · Open Day Registration · Interactive UIs',
  'JavaScript (ES6+)': 'Async State, Canvas Effects & Client Architecture',
  'Tailwind CSS': 'TrivoDZ · Rushd · Job Board · Open Day Design Systems',
  'Alpine.js': 'TrivoDZ · Lightweight Server-Driven Storefront Interactions',
  HTML5: 'Semantic Markup, Accessibility & Responsive Structures',
  CSS3: 'GPU-Accelerated Keyframes, Masking & 3D Perspective Styling',
  'Chargily Pay v2 (Edahabia)': 'TrivoDZ · Algerian Edahabia Instant Checkout',
  'Google Pay': 'TrivoDZ · Express Mobile & International Checkout',
  'Apple Pay': 'TrivoDZ · Frictionless iOS & Safari Payment Processing',
  Clerk: 'Rushd / رشد · Session Management & Cross-Platform Auth',
  DomPDF: 'TrivoDZ · Automated Branded PDF Invoices on Order Fulfillment',
  Resend: 'TrivoDZ · High-Deliverability License Keys & Receipt Emails',
  'Git/GitHub': 'Version Control, CI Workflows & GitHub Pages Delivery',
  cPanel: 'Production PHP/Laravel Hosting, Cron Jobs & SSL Operations',
}

export const services = [
  {
    id: 'digital-stores',
    title: 'Custom Managed Digital Stores',
    icon: 'store',
    description:
      'Turnkey e-commerce systems for Algerian digital & subscription sellers — powered by the TrivoDZ Store-as-a-Service architecture with automated key delivery, Edahabia payments, invoicing, and affiliate tracking.',
    deliverables: [
      'Chargily Pay v2 (Edahabia), Google Pay & Apple Pay checkout',
      'Instant license/subscription delivery & DomPDF invoicing',
      'Filament operations dashboard & influencer affiliate engine',
    ],
  },
  {
    id: 'web-apps',
    title: 'Full-Stack Web Applications',
    icon: 'layers',
    description:
      'Custom Laravel & Filament backoffices paired with fast, responsive React interfaces — architected for relational data integrity, clean APIs, and dependable production operations.',
    deliverables: [
      'Laravel 11 & 13 RESTful APIs, Eloquent models & MariaDB/MySQL',
      'Filament admin panels with role-based workflows & soft deletes',
      'Modern React + Tailwind CSS interfaces built for mobile & desktop',
    ],
  },
]

export const contactMethods = [
  {
    id: 'email',
    label: 'Email',
    value: 'trk010tgtek@gmail.com',
    href: 'mailto:trk010tgtek@gmail.com',
    icon: 'mail',
    actionLabel: 'Send Email',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    value: '+213 780 323 128',
    href: 'https://wa.me/213780323128',
    icon: 'whatsapp',
    actionLabel: 'Message on WhatsApp',
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/trk00t',
    href: 'https://github.com/trk00t',
    icon: 'github',
    actionLabel: 'View GitHub',
  },
]
