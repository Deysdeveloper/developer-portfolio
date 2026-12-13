import type { IconType } from 'react-icons'
import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiKotlin,
  SiJetpackcompose,
  SiFirebase,
  SiNodedotjs,
  SiPostgresql,
  SiRedis,
  SiFigma,
  SiGo,
} from 'react-icons/si'

// ─── SITE DATA ───────────────────────────────────────────────────────────────
// Single source of truth for TwinStack Agency (Debojyoti Dey & Kshitij Dixit).

export const siteConfig = {
  name:    'TwinStack',
  tagline: 'Mobile apps and web products, built by two developers.',
  description:
    'TwinStack is a two-developer team in Bengaluru. Debojyoti builds native Android apps and health-tech products. Kshitij builds full-stack web platforms and AI-powered dashboards. Both of us talk to clients directly, so you get a clear plan and a working release.',
  email:    'twinstackagency@gmail.com',
  location: 'Bengaluru, India',
  availability: '✦ Available for Projects • Bengaluru, India',
  teamLinks: {
    debojyoti: {
      name: 'Debojyoti Dey',
      linkedin: 'https://www.linkedin.com/in/debojyoti-dey1410/',
      github: 'https://github.com/Deysdeveloper',
    },
    kshitij: {
      name: 'Kshitij Dixit',
      linkedin: 'https://www.linkedin.com/in/kshitij-dixit-426461250/',
      github: 'https://github.com/kshitijdixit23',
    },
  },
}

// ─── Navbar links ─────────────────────────────────────────────────────────────
export const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Work',     href: '#work'     },
  { label: 'Process',  href: '#process'  },
  { label: 'About',    href: '#about'    },
  { label: 'Pricing',  href: '#pricing'  },
  { label: 'Contact',  href: '#contact'  },
]

// ─── Hero metrics ─────────────────────────────────────────────────────────────
export const heroMetrics = [
  { icon: 'verified', label: '15+ Client Meetings Handled' },
  { icon: 'bolt',     label: '1 App Live on Google Play' },
  { icon: 'star',     label: 'Android · Web · AI/NLP' },
]

// ─── Services ─────────────────────────────────────────────────────────────────
export const services = [
  {
    id:          'web',
    icon:        'language',
    iconColor:   'text-blue-500',
    iconBg:      'bg-blue-500/20',
    title:       'Full-Stack Web Development',
    description:
      'MERN-stack platforms, corporate & government websites, and AI-powered dashboards built with industry-standard architecture.',
    tags:        [
      { label: 'Next.js', color: 'text-blue-500' },
      { label: 'React', color: 'text-blue-500' },
      { label: 'Node.js', color: 'text-blue-500' },
    ],
  },
  {
    id:          'android',
    icon:        'android',
    iconColor:   'text-indigo-400',
    iconBg:      'bg-indigo-500/20',
    title:       'Native Android Development',
    description:
      'Offline-first Android apps built with Kotlin, Jetpack Compose, Room, and MVVM architecture for fluid 60fps UX.',
    tags:        [
      { label: 'Kotlin', color: 'text-indigo-400' },
      { label: 'Jetpack Compose', color: 'text-indigo-400' },
      { label: 'MVVM', color: 'text-indigo-400' },
    ],
  },
  {
    id:          'ai',
    icon:        'design_services',
    iconColor:   'text-purple-400',
    iconBg:      'bg-purple-500/20',
    title:       'Health Tech & AI/NLP',
    description:
      'From on-device TensorFlow Lite anomaly detection and Health Connect to Python NLP and generative AI features.',
    tags:        [
      { label: 'TensorFlow Lite', color: 'text-purple-400' },
      { label: 'Python & NLP', color: 'text-purple-400' },
      { label: 'Generative AI', color: 'text-purple-400' },
    ],
  },
  {
    id:          'delivery',
    icon:        'security',
    iconColor:   'text-blue-500',
    iconBg:      'bg-blue-500/20',
    title:       'Direct Client Delivery',
    description:
      'You talk straight to the developers writing your code. Clear scoping, transparent updates, and clean maintainable handoffs.',
    tags:        [
      { label: 'Firebase', color: 'text-blue-500' },
      { label: 'MongoDB', color: 'text-blue-500' },
      { label: 'React Native', color: 'text-blue-500' },
    ],
  },
]

// ─── Portfolio projects ───────────────────────────────────────────────────────
export interface ProjectItem {
  id:          string
  category:    ('web' | 'mobile' | 'design')[]
  author:      string
  badge:       string
  badgeColor:  string
  blobColor:   string
  metric:      { label: string; value: string }
  title:       string
  description: string
  highlights?: string[]
  tags:        { label: string; color: string }[]
  link?:       { label: string; href: string }
}

export const projects: ProjectItem[] = [
  {
    id:          'daily-voice-journal',
    category:    ['mobile', 'design'],
    author:      'Debojyoti Dey',
    badge:       'Live on Google Play',
    badgeColor:  'text-emerald-400',
    blobColor:   'bg-teal-500/20',
    metric:      { label: 'Privacy & Storage', value: '100% Offline' },
    title:       'Daily Voice Journal',
    description:
      'A voice journaling app that works fully offline and needs no login, so every recording stays private on the phone.',
    highlights: [
      'One-tap recording with a real-time waveform',
      'Notes sorted automatically into Today, Yesterday and Older',
      'Full playback controls, sharing and dark mode',
    ],
    tags: [
      { label: 'Kotlin',          color: 'text-indigo-400' },
      { label: 'Jetpack Compose', color: 'text-indigo-400' },
      { label: 'Room',            color: 'text-blue-500'   },
      { label: 'MediaRecorder',   color: 'text-teal-400'   },
      { label: 'MVVM',            color: 'text-purple-400' },
    ],
    link: {
      label: 'View on Google Play',
      href:  'https://play.google.com/store/apps/details?id=com.Deysdeveloper.dailyvoicejournalapp',
    },
  },
  {
    id:          'chartwell-inc',
    category:    ['web', 'design'],
    author:      'Kshitij Dixit',
    badge:       'Website for a Government of Guyana project',
    badgeColor:  'text-indigo-400',
    blobColor:   'bg-indigo-500/20',
    metric:      { label: 'Project Scope', value: 'Multi-Page Web' },
    title:       'Chartwell Inc. Website',
    description:
      'A multi-page website for Chartwell Inc., a Guyana-focused investment and development company connecting international partners with opportunities in infrastructure, energy, healthcare and education. Built in JavaScript for the Government of Guyana.',
    tags: [
      { label: 'JavaScript',        color: 'text-blue-500'   },
      { label: 'HTML and CSS',      color: 'text-indigo-400' },
      { label: 'Responsive design', color: 'text-purple-400' },
    ],
    link: {
      label: 'Visit the website',
      href:  'https://democracyguyana.com/chartwell-inc/',
    },
  },
  {
    id:          'healium-intelliscan',
    category:    ['mobile'],
    author:      'Debojyoti Dey',
    badge:       'Client project, in development',
    badgeColor:  'text-blue-500',
    blobColor:   'bg-blue-500/20',
    metric:      { label: 'Engagement', value: 'Client Pitched' },
    title:       'Healium Intelliscan App',
    description:
      'A mobile app Debojyoti is building for a client he pitched and won himself, currently in active development.',
    tags: [
      { label: 'Android',         color: 'text-indigo-400' },
      { label: 'Client delivery', color: 'text-blue-500'   },
    ],
  },
  {
    id:          'vitasense',
    category:    ['mobile'],
    author:      'Debojyoti Dey',
    badge:       'Health tech',
    badgeColor:  'text-teal-400',
    blobColor:   'bg-teal-500/20',
    metric:      { label: 'On-Device ML', value: 'TensorFlow Lite' },
    title:       'Chronic Disease Management App (VitaSense)',
    description:
      'A health monitoring system that tracks vitals and flags unusual readings early.',
    highlights: [
      'Tracks heart rate, blood pressure, SpO₂ and steps through Health Connect',
      'Machine-learning anomaly detection with severity alerts',
      'Separate doctor and patient dashboards with live monitoring',
    ],
    tags: [
      { label: 'Kotlin',          color: 'text-indigo-400' },
      { label: 'Firebase',        color: 'text-amber-500'  },
      { label: 'TensorFlow Lite', color: 'text-teal-400'   },
    ],
    link: {
      label: 'View VitaSense on GitHub',
      href:  'https://github.com/Deysdeveloper/VitaSense',
    },
  },
  {
    id:          'stocksense',
    category:    ['web'],
    author:      'Kshitij Dixit',
    badge:       'In progress',
    badgeColor:  'text-purple-400',
    blobColor:   'bg-purple-500/20',
    metric:      { label: 'NLP Sentiment Accuracy', value: '~75%' },
    title:       'StockSense: News Sentiment Dashboard',
    description:
      'An NLP model trained on a Kaggle finance news dataset that predicts financial news sentiment and outputs a buy or don’t-buy signal with about 75% accuracy, wrapped in a MERN-stack dashboard. Prediction model only, not financial advice.',
    tags: [
      { label: 'React',   color: 'text-blue-400'   },
      { label: 'Node.js', color: 'text-green-500'  },
      { label: 'MongoDB', color: 'text-emerald-400'},
      { label: 'Python',  color: 'text-blue-500'   },
      { label: 'NLP',     color: 'text-purple-400' },
    ],
    link: {
      label: 'View on GitHub',
      href:  'https://github.com/kshitijdixit23/STOCK-SENSE-A-News-Sentiments-Dashboard',
    },
  },
  {
    id:          'ev-trip-planner',
    category:    ['web'],
    author:      'Kshitij Dixit & Debojyoti Dey',
    badge:       'Internship project, built together',
    badgeColor:  'text-blue-400',
    blobColor:   'bg-blue-500/20',
    metric:      { label: 'Vision Astra EV Academy', value: 'Full-Stack' },
    title:       'EV Trip Planner',
    description:
      'Built by Kshitij and Debojyoti on both frontend and backend during an internship at Vision Astra EV Academy. Predicts electric car travel range on a given charge, plots it on an open map API, lists nearest charging stations, and compares car models.',
    tags: [
      { label: 'Full-stack',       color: 'text-blue-500'   },
      { label: 'Map API',          color: 'text-indigo-400' },
      { label: 'Range prediction', color: 'text-teal-400'   },
      { label: 'EV charging data', color: 'text-purple-400' },
    ],
    link: {
      label: 'View on GitHub',
      href:  'https://github.com/kshitijdixit23/EvtripPlaner',
    },
  },
  {
    id:          'easyshop',
    category:    ['mobile'],
    author:      'Debojyoti Dey',
    badge:       'E-commerce',
    badgeColor:  'text-indigo-400',
    blobColor:   'bg-indigo-500/20',
    metric:      { label: 'Auth & Sync', value: 'Firebase' },
    title:       'EasyShop',
    description:
      'A shopping app with sign up, login and product browsing, using Firebase for authentication and data.',
    tags: [
      { label: 'Kotlin',          color: 'text-indigo-400' },
      { label: 'Jetpack Compose', color: 'text-indigo-400' },
      { label: 'Firebase',        color: 'text-amber-500'  },
    ],
    link: {
      label: 'View on GitHub',
      href:  'https://github.com/Deysdeveloper/EasyShop',
    },
  },
  {
    id:          'moodmate',
    category:    ['mobile', 'design'],
    author:      'Debojyoti Dey',
    badge:       'Wellbeing',
    badgeColor:  'text-purple-400',
    blobColor:   'bg-purple-500/20',
    metric:      { label: 'UI Architecture', value: 'Compose' },
    title:       'MoodMate',
    description:
      'An app for tracking mood, writing journal entries and spotting mood trends over time.',
    tags: [
      { label: 'Kotlin',          color: 'text-indigo-400' },
      { label: 'Jetpack Compose', color: 'text-indigo-400' },
      { label: 'Firebase',        color: 'text-amber-500'  },
    ],
    link: {
      label: 'View on GitHub',
      href:  'https://github.com/Deysdeveloper/MoodMate',
    },
  },
]

// ─── Process steps ────────────────────────────────────────────────────────────
export const processSteps = [
  {
    step:  '01',
    icon:  'lightbulb',
    title: 'You Talk to the Developer',
    description:
      'The person who writes your code is the person you speak with, so feedback goes straight to the work with zero agency handoffs.',
  },
  {
    step:  '02',
    icon:  'design_services',
    title: 'Experienced Client Discovery',
    description:
      'Kshitij has handled 15+ client meetings, and Debojyoti pitches and meets clients directly, so requirements are crystal clear before coding.',
  },
  {
    step:  '03',
    icon:  'code',
    title: 'Right Tool & Clean Code',
    description:
      'Native Kotlin/MVVM when device performance matters, React Native for cross-platform, and standard MERN conventions on the web.',
  },
  {
    step:  '04',
    icon:  'rocket_launch',
    title: 'AI Where It Helps',
    description:
      'From on-device TensorFlow Lite health models to Python NLP and generative AI features, we add intelligence only where it improves the product.',
  },
]

// ─── Tech Stack ───────────────────────────────────────────────────────────────
export interface TechItem {
  label: string
  color: string
  icon: IconType
  iconColor?: string
  iconClass?: string
}

export const techStack: TechItem[] = [
  {
    label: 'Next.js',
    color: 'text-blue-500',
    icon: SiNextdotjs,
    iconClass: 'text-slate-900 dark:text-white',
  },
  {
    label: 'React',
    color: 'text-blue-400',
    icon: SiReact,
    iconColor: '#61DAFB',
  },
  {
    label: 'TypeScript',
    color: 'text-indigo-400',
    icon: SiTypescript,
    iconColor: '#3178C6',
  },
  {
    label: 'Tailwind',
    color: 'text-blue-500',
    icon: SiTailwindcss,
    iconColor: '#06B6D4',
  },
  {
    label: 'Kotlin',
    color: 'text-indigo-400',
    icon: SiKotlin,
    iconColor: '#7F52FF',
  },
  {
    label: 'Compose',
    color: 'text-indigo-400',
    icon: SiJetpackcompose,
    iconColor: '#4285F4',
  },
  {
    label: 'Firebase',
    color: 'text-amber-500',
    icon: SiFirebase,
    iconColor: '#FFCA28',
  },
  {
    label: 'Node.js',
    color: 'text-green-500',
    icon: SiNodedotjs,
    iconColor: '#5FA04E',
  },
  {
    label: 'PostgreSQL',
    color: 'text-blue-400',
    icon: SiPostgresql,
    iconColor: '#4169E1',
  },
  {
    label: 'Redis',
    color: 'text-rose-500',
    icon: SiRedis,
    iconColor: '#FF4438',
  },
  {
    label: 'Figma',
    color: 'text-purple-400',
    icon: SiFigma,
    iconColor: '#F24E1E',
  },
  {
    label: 'Go',
    color: 'text-teal-400',
    icon: SiGo,
    iconColor: '#00ADD8',
  },
]

// ─── Team / About ─────────────────────────────────────────────────────────────
export const team = [
  {
    name:     'Debojyoti Dey',
    initials: 'DD',
    accent:   'teal',
    role:     'Android Developer',
    bio:      'Builds native apps with Kotlin and Jetpack Compose, using MVVM architecture and Firebase. Has a live app on Google Play and health-tech work that uses on-device machine learning. Pitches and meets clients directly and is currently building the Healium Intelliscan app.',
    skills:   ['Kotlin', 'Jetpack Compose', 'Firebase', 'Room', 'Retrofit', 'TensorFlow Lite'],
    social:   {
      github:   'https://github.com/Deysdeveloper',
      linkedin: 'https://www.linkedin.com/in/debojyoti-dey1410/',
    },
  },
  {
    name:     'Kshitij Dixit',
    initials: 'KD',
    accent:   'indigo',
    role:     'Full-Stack Developer',
    bio:      'Builds MERN-stack applications using industry-standard development practices. Now expanding into Python, NLP and generative AI to build intelligent, AI-powered products that solve real-world problems. Has handled 15+ client meetings and leads client communication.',
    skills:   ['React', 'Next.js', 'Node.js', 'Express', 'MongoDB', 'React Native', 'Python', 'NLP', 'Generative AI'],
    social:   {
      github:   'https://github.com/kshitijdixit23',
      linkedin: 'https://www.linkedin.com/in/kshitij-dixit-426461250/',
    },
  },
]

export const aboutStats = [
  { value: '15+', label: 'Client meetings handled' },
  { value: '1',   label: 'App live on Google Play' },
  { value: '2',   label: 'Products in active development' },
  { value: '1',   label: 'Website built for a Guyana government project' },
]

export const domains = [
  {
    title:       'Native Android',
    description: 'Offline-first apps, media recording and playback, local databases and clean MVVM structure.',
    lead:        'Debojyoti Dey',
  },
  {
    title:       'Health tech and AI',
    description: 'Vitals tracking, Health Connect integration, doctor and patient roles, and on-device anomaly detection.',
    lead:        'Debojyoti Dey',
  },
  {
    title:       'Government and corporate web',
    description: 'JavaScript websites for organisations, including work on a project for the Government of Guyana.',
    lead:        'Kshitij Dixit',
  },
  {
    title:       'Fintech and NLP',
    description: 'A news sentiment dashboard for financial markets, using a model trained on a financial dataset.',
    lead:        'Kshitij Dixit',
  },
]

// ─── Pricing tiers ────────────────────────────────────────────────────────────
export const pricingTiers = [
  {
    id:         'starter',
    name:       'Starter',
    price:      '$4,999',
    period:     'one-time',
    tagline:    'Perfect for landing pages & MVPs',
    highlight:  false,
    features: [
      'Up to 5 pages',
      'Responsive design',
      'Basic SEO setup',
      'Contact form',
      '2 revision rounds',
      '30-day support',
    ],
    cta: 'Get Started',
  },
  {
    id:         'growth',
    name:       'Growth',
    price:      '$12,999',
    period:     'one-time',
    tagline:    'Full-featured web or mobile product',
    highlight:  true,
    badge:      'Most Popular',
    features: [
      'Unlimited pages / screens',
      'Custom UI/UX design',
      'Auth & user management',
      'API integrations',
      'CI/CD pipeline',
      '60-day support',
      'Performance audit',
    ],
    cta: 'Book a Free Call',
  },
  {
    id:         'retainer',
    name:       'Retainer',
    price:      '$4,999',
    period:     'per month',
    tagline:    'Continuous development & support',
    highlight:  false,
    features: [
      '40 dev hours / month',
      'Priority response (< 4 h)',
      'Weekly progress calls',
      'Unlimited bug fixes',
      'Feature delivery',
      'Monthly performance report',
    ],
    cta: 'Start Retainer',
  },
]

// ─── Footer links ─────────────────────────────────────────────────────────────
export const footerLinks = {
  services: [
    { label: 'Full-Stack Web',    href: '#services' },
    { label: 'Native Android',    href: '#services' },
    { label: 'Health Tech & AI',  href: '#services' },
    { label: 'Client Delivery',   href: '#services' },
  ],
  company: [
    { label: 'Work',    href: '#work'    },
    { label: 'Process', href: '#process' },
    { label: 'About',   href: '#about'   },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Contact', href: '#contact' },
  ],
}
