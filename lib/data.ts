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
// Edit all text, links, and content here. This is the single source of truth
// for every string, project, service, team member and pricing tier on the site.

export const siteConfig = {
  name:    'TwinStack',
  tagline: 'We build fast, beautiful websites & mobile apps for your business',
  description:
    'Two senior engineers crafting high-performance digital products from concept to launch. Zero agency bloat, 100% direct collaboration.',
  email:   'hello@twinstack.dev',   // TODO: replace with your email
  phone:   '+91 98765 43210',        // TODO: replace with your phone
  location: 'Bangalore, India',
  social: {
    twitter:  'https://twitter.com/twinstack',   // TODO
    github:   'https://github.com/twinstack',    // TODO
    linkedin: 'https://linkedin.com/company/twinstack', // TODO
    dribbble: 'https://dribbble.com/twinstack',  // TODO
  },
  availability: '✦ Available for Q2 & Q3 Projects • Boutique Studio',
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
  { icon: 'verified', label: '45+ Products Shipped' },
  { icon: 'bolt',     label: '99.8% On-Time Delivery' },
  { icon: 'star',     label: '★ 5.0 Rating on Clutch' },
]

// ─── Services ─────────────────────────────────────────────────────────────────
export const services = [
  {
    id:          'web',
    icon:        'language',
    iconColor:   'text-blue-500',
    iconBg:      'bg-blue-500/20',
    title:       'Website Development',
    description:
      'Lightning-fast, responsive web apps and Jamstack marketing sites engineered for conversion and SEO.',
    tags:        [{ label: 'Next.js', color: 'text-blue-500' }, { label: 'Tailwind', color: 'text-blue-500' }, { label: 'TypeScript', color: 'text-blue-500' }],
  },
  {
    id:          'android',
    icon:        'android',
    iconColor:   'text-indigo-400',
    iconBg:      'bg-indigo-500/20',
    title:       'Android App Development',
    description:
      'Native and multiplatform mobile applications built with Kotlin and Jetpack Compose for fluid 60fps UX.',
    tags:        [{ label: 'Kotlin', color: 'text-indigo-400' }, { label: 'Compose', color: 'text-indigo-400' }, { label: 'Android SDK', color: 'text-indigo-400' }],
  },
  {
    id:          'design',
    icon:        'design_services',
    iconColor:   'text-purple-400',
    iconBg:      'bg-purple-500/20',
    title:       'UI/UX Design',
    description:
      'Pixel-perfect wireframes, design systems, and delightful micro-interactions built for user retention.',
    tags:        [{ label: 'Figma', color: 'text-purple-400' }, { label: 'Design Systems', color: 'text-purple-400' }, { label: 'Prototypes', color: 'text-purple-400' }],
  },
  {
    id:          'maintenance',
    icon:        'security',
    iconColor:   'text-blue-500',
    iconBg:      'bg-blue-500/20',
    title:       'Maintenance & Support',
    description:
      'Proactive security patches, performance audits, uptime monitoring, and continuous feature delivery.',
    tags:        [{ label: 'CI/CD', color: 'text-blue-500' }, { label: 'Monitoring', color: 'text-blue-500' }, { label: '24/7 SLA', color: 'text-blue-500' }],
  },
]

// ─── Portfolio projects ───────────────────────────────────────────────────────
export const projects = [
  {
    id:          'finpulse',
    category:    ['web', 'mobile'],
    badge:       'FINTECH 2.0',
    badgeColor:  'text-blue-500',
    blobColor:   'bg-blue-500/20',
    metric:      { label: 'Total Transacted', value: '$42.8M' },
    title:       'FinPulse — Fintech Dashboard & Mobile App',
    description: 'Scaled to 120,000 active users with 4.9★ rating and sub-second transaction times.',
    tags:        [
      { label: 'Next.js',    color: 'text-blue-500'  },
      { label: 'TypeScript', color: 'text-blue-500'  },
      { label: 'Kotlin',     color: 'text-indigo-400'},
      { label: 'Tailwind',   color: 'text-[--tag-text]' },
    ],
    // TODO: replace placeholder with real project image
    image:       null,
  },
  {
    id:          'aura',
    category:    ['mobile', 'design'],
    badge:       'HEALTH & IOT',
    badgeColor:  'text-indigo-400',
    blobColor:   'bg-indigo-500/20',
    metric:      { label: 'Sleep Quality Index', value: '98%' },
    title:       'Aura Health — Smart Wellness Companion',
    description: 'Featured on Google Play with 85% day-30 user retention and instant sync.',
    tags:        [
      { label: 'Kotlin',         color: 'text-indigo-400'},
      { label: 'Jetpack Compose',color: 'text-indigo-400'},
      { label: 'Firebase',       color: 'text-blue-500'  },
      { label: 'Figma',          color: 'text-purple-400'},
    ],
    image: null,
  },
  {
    id:          'sphere',
    category:    ['web'],
    badge:       'B2B LOGISTICS',
    badgeColor:  'text-blue-500',
    blobColor:   'bg-blue-500/20',
    metric:      { label: 'Fleet Dispatch Latency', value: '-42%' },
    title:       'Sphere Logistics — B2B Fleet Management',
    description: 'Reduced dispatch latency by 42% for a nationwide transport network.',
    tags:        [
      { label: 'React',      color: 'text-blue-500'  },
      { label: 'Node.js',    color: 'text-indigo-400'},
      { label: 'PostgreSQL', color: 'text-purple-400'},
      { label: 'Redis',      color: 'text-blue-500'  },
    ],
    image: null,
  },
  {
    id:          'orion',
    category:    ['design', 'web'],
    badge:       'SAAS PLATFORM',
    badgeColor:  'text-purple-400',
    blobColor:   'bg-purple-500/20',
    metric:      { label: 'MRR Growth', value: '3.2×' },
    title:       'Orion SaaS — Analytics Platform Redesign',
    description: 'Complete product redesign that tripled MRR within 6 months post-launch.',
    tags:        [
      { label: 'Figma',      color: 'text-purple-400'},
      { label: 'React',      color: 'text-blue-500'  },
      { label: 'Storybook',  color: 'text-purple-400'},
      { label: 'TypeScript', color: 'text-blue-500'  },
    ],
    image: null,
  },
]

// ─── Process steps ────────────────────────────────────────────────────────────
export const processSteps = [
  {
    step:  '01',
    icon:  'lightbulb',
    title: 'Discovery & Scoping',
    description:
      'We dig into your goals, users, and constraints. A focused kick-off call yields a clear brief, tech spec, and fixed-price quote — no surprises.',
  },
  {
    step:  '02',
    icon:  'design_services',
    title: 'Design & Prototype',
    description:
      'High-fidelity Figma screens and interactive prototypes. You see and approve every screen before a single line of production code is written.',
  },
  {
    step:  '03',
    icon:  'code',
    title: 'Engineering Sprint',
    description:
      'Agile two-week sprints with weekly demos. Clean, tested code merged to main — you get access to the repo from day one.',
  },
  {
    step:  '04',
    icon:  'rocket_launch',
    title: 'Launch & Handoff',
    description:
      'CI/CD pipeline, production deploy, monitoring setup, and a full handoff session. We stay on call for 30 days post-launch.',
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
    name:    'Alex Reeves',  // TODO: replace with your name
    role:    'Co-founder & Full-Stack Engineer',
    avatar:  null,           // TODO: replace with /images/alex.jpg
    bio:     'Led engineering at two YC-backed startups. Obsessed with performance-first architecture and clean, maintainable code.',
    skills:  ['Next.js', 'TypeScript', 'Go', 'PostgreSQL'],
    social:  { github: '#', linkedin: '#', twitter: '#' },
  },
  {
    name:    'Jordan Kim',   // TODO: replace with your name
    role:    'Co-founder & Mobile Engineer',
    avatar:  null,
    bio:     'Ex-Google Android engineer. Shipped apps with 10M+ downloads. Passionate about native UX and smooth 60fps interactions.',
    skills:  ['Kotlin', 'Jetpack Compose', 'Firebase', 'Figma'],
    social:  { github: '#', linkedin: '#', twitter: '#' },
  },
]

export const aboutStats = [
  { value: '45+', label: 'Products Shipped'   },
  { value: '5★',  label: 'Clutch Rating'       },
  { value: '4yr', label: 'Industry Experience' },
  { value: '99%', label: 'On-Time Delivery'    },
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
    { label: 'Website Development', href: '#services' },
    { label: 'Android Apps',        href: '#services' },
    { label: 'UI/UX Design',        href: '#services' },
    { label: 'Maintenance',         href: '#services' },
  ],
  company: [
    { label: 'Work',    href: '#work'    },
    { label: 'Process', href: '#process' },
    { label: 'About',   href: '#about'   },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Contact', href: '#contact' },
  ],
}
