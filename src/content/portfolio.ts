import { ASSETS } from "@/lib/assets";

export const PROFILE = {
  name: "V64 Digital — Mr Damilare",
  shortName: "V64 Digital",
  role: "Senior Web Developer",
  location: "Nigeria",
  address: "Esa-Oke, Osun State, Nigeria",
  goal:
    "I build dependable web products that make complex services simple to find, understand and use — from the first sketch to a fast, accessible site live in production.",
  timezone: "Africa/Lagos",
  timezoneLabel: "WAT",
  email: "info@v64digital.com",
  phone: "+2348071038973",
  github: "https://github.com/V64digital",
  githubHandle: "V64digital",
  telegram: "https://t.me/v64digital",
  telegramHandle: "@v64digital",
  facebook: "https://www.facebook.com/v64digital",
  facebookHandle: "@v64digital",
  v64: "https://v64digital.com",
  pitch:
    "Senior developer building and leading production websites for real businesses — designed for speed, clarity and conversion.",
  bio: [
    "I'm V64 Digital — Mr Damilare, a senior web developer based in Nigeria. I design, build and maintain responsive websites and web applications, with a focus on clean interfaces, reliable back ends and measurable business results.",
    "I lead the nine V64digital service sites, covering everything from information architecture and visual design to deployment, analytics and ongoing improvement. I care about the details that make a site feel effortless: fast pages, clear content, accessible components and a smooth path from question to enquiry.",
  ],
} as const;

export const FACTS = [
  { value: "9", label: "service websites live" },
  { value: "6+", label: "years building for the web" },
  { value: "WAT", label: "Nigeria time, UTC+1" },
] as const;

export type Project = {
  id:
    | "tiling"
    | "roofing"
    | "electrical"
    | "plumbing"
    | "landscape"
    | "cleaning"
    | "catering"
    | "carpenters"
    | "builders";
  title: string;
  kind: string;
  summary: string;
  highlights: string[];
  stack: string[];
  hosting: string;
  liveUrl: string;
  githubUrl?: string;
  apiDocsUrl?: string;
  notLive?: boolean;
  ai?: string;
  coverImage?: string;
  bannerImage?: string;
  demoUrl?: string;
  images?: string[];
  image?: string;
  imageAlt?: string;
  team?: boolean;
  repos?: { label: string; url: string }[];
  coverLine?: string;
  caseStudy?: CaseStudy;
};


export type CaseStudy = {
  pitch: string;
  facts: { label: string; value: string }[];
  problem: string;
  solution: string;
  steps?: { title: string; text: string }[];
  screens: {
    group: string;
    title: string;
    text: string;
    desktop?: string;
    phone: string;
  }[];
  stats: { value: number; suffix?: string; label: string }[];
  practices: string[];
  challenges?: { title: string; fix: string; result: string }[];
  future?: { when: string; title: string; text: string }[];
  security?: {
    kind: "auth" | "access" | "session" | "guard";
    title: string;
    points: { label: string; brand?: "cloudflare" | "google" }[];
  }[];
  highlights?: {
    icon: "ai" | "qr" | "shield" | "live" | "offline" | "sync" | "timer" | "lang" | "exam";
    tag: string;
    title: string;
    text: string;
  }[];
  tryIt?: {
    icon: "store" | "search" | "key" | "qr";
    title: string;
    text: string;
    cta: string;
    href: string;
  }[];
};

const projectImage = (id: Project["id"], n: number) => `/projects/${id}-${n}.jpg`;

export const PROJECTS: Project[] = [
  {
    id: "tiling",
    title: "Tiling",
    kind: "Home services · Tiling",
    summary:
      "A focused lead-generation site for tiling and bathroom surface work, with clear service pages, project photography and a single, frictionless enquiry route.",
    highlights: [
      "Service-first information architecture with fast, mobile-first pages",
      "Local project photography and trust signals on every service page",
      "One enquiry path into email, phone and WhatsApp",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    hosting: "V64 Digital",
    liveUrl: "https://tiling.v64digital.com/",
    githubUrl: "https://github.com/V64digital",
    image: projectImage("tiling", 1),
    images: [projectImage("tiling", 1), projectImage("tiling", 2)],
    imageAlt: "Tiling project completed by the V64digital tiling team",
    coverLine: "Surfaces built to last",
  },
  {
    id: "roofing",
    title: "Roofing",
    kind: "Home services · Roofing",
    summary:
      "A complete roofing site covering repairs, replacements, gutters and storm damage, built to answer urgent questions and turn visitors into qualified enquiries.",
    highlights: [
      "Dedicated pages for inspection, repair, replacement and gutter work",
      "Emergency-first calls to action above the fold",
      "Reusable service-page layout shared across the V64digital network",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    hosting: "V64 Digital",
    liveUrl: "https://roofing.v64digital.com/",
    githubUrl: "https://github.com/V64digital",
    image: projectImage("roofing", 1),
    images: [projectImage("roofing", 1), projectImage("roofing", 2)],
    imageAlt: "Roofing work shown on the V64digital roofing site",
    coverLine: "Repairs, replacement and gutters",
  },
  {
    id: "electrical",
    title: "Electrical",
    kind: "Home services · Electrical",
    summary:
      "An electrical services website for residential, commercial and industrial clients, with clear safety messaging and Journey-ready enquiry links.",
    highlights: [
      "Service taxonomy for repairs, installations, testing and backup power",
      "Accessible contact routes on every screen size",
      "Performance-focused build with local imagery throughout",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    hosting: "V64 Digital",
    liveUrl: "https://electrical.v64digital.com/",
    githubUrl: "https://github.com/V64digital",
    image: projectImage("electrical", 1),
    images: [projectImage("electrical", 1), projectImage("electrical", 2)],
    imageAlt: "Commercial electrical installation from the V64digital electrical site",
    coverLine: "Power, safely delivered",
  },
  {
    id: "plumbing",
    title: "Plumbing",
    kind: "Home services · Plumbing",
    summary:
      "A plumbing site for leak repairs, pipework, installations and drainage, structured so customers can find the right service and request help immediately.",
    highlights: [
      "Urgent-call layout with phone and WhatsApp first",
      "Detailed service pages backed by local project imagery",
      "Form handoff with a clear email fallback",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    hosting: "V64 Digital",
    liveUrl: "https://plumbing.v64digital.com/",
    githubUrl: "https://github.com/V64digital",
    image: projectImage("plumbing", 1),
    images: [projectImage("plumbing", 1), projectImage("plumbing", 2)],
    imageAlt: "Bathroom plumbing installation from the V64digital plumbing site",
    coverLine: "Flow restored, fast",
  },
  {
    id: "landscape",
    title: "Landscape",
    kind: "Home services · Landscaping",
    summary:
      "A landscape design, construction and garden maintenance site that presents outdoor projects clearly and makes booking a visit straightforward.",
    highlights: [
      "Gallery-led layout with local, high-quality project photography",
      "Separate paths for design, build and ongoing maintenance",
      "Consistent V64digital contact and social system",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    hosting: "V64 Digital",
    liveUrl: "https://lanscape.v64digital.com/",
    githubUrl: "https://github.com/V64digital",
    image: projectImage("landscape", 1),
    images: [projectImage("landscape", 1), projectImage("landscape", 2)],
    imageAlt: "Landscape project featured on the V64digital landscaping site",
    coverLine: "Outdoor spaces, considered",
  },
  {
    id: "cleaning",
    title: "Cleaning",
    kind: "Home services · Cleaning",
    summary:
      "A residential and commercial cleaning site with service-specific pages, transparent process details and a prominent quote request.",
    highlights: [
      "Clean, trust-led layout for homes, offices and commercial sites",
      "Service photography and a simple enquiry flow",
      "Reusable design system across the nine-site portfolio",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    hosting: "V64 Digital",
    liveUrl: "https://cleaning.v64digital.com/",
    githubUrl: "https://github.com/V64digital",
    image: projectImage("cleaning", 1),
    images: [projectImage("cleaning", 1), projectImage("cleaning", 2)],
    imageAlt: "Commercial cleaning work from the V64digital cleaning site",
    coverLine: "Spaces that feel looked after",
  },
  {
    id: "catering",
    title: "Catering",
    kind: "Home services · Catering",
    summary:
      "A catering website for corporate events, weddings and social celebrations, built around rich food photography and a smooth enquiry process.",
    highlights: [
      "Event-type pages with clear menus and service areas",
      "Image-led layouts tuned for mobile and desktop",
      "Consistent phone, WhatsApp and email contact routes",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    hosting: "V64 Digital",
    liveUrl: "https://catering.v64digital.com/",
    githubUrl: "https://github.com/V64digital",
    image: projectImage("catering", 1),
    images: [projectImage("catering", 1), projectImage("catering", 2)],
    imageAlt: "Wedding catering spread from the V64digital catering site",
    coverLine: "Food worth gathering for",
  },
  {
    id: "carpenters",
    title: "Carpenters",
    kind: "Home services · Carpentry",
    summary:
      "A carpentry site for bespoke work, craftsmanship and repairs, using project photography and plain language to help clients choose the right service.",
    highlights: [
      "Portfolio-style galleries for finished work",
      "Craft-led copy with fast routes to contact",
      "Local assets and a shared V64digital visual language",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    hosting: "V64 Digital",
    liveUrl: "https://carpenters.v64digital.com/",
    githubUrl: "https://github.com/V64digital",
    image: projectImage("carpenters", 1),
    images: [projectImage("carpenters", 1), projectImage("carpenters", 2)],
    imageAlt: "Bespoke carpentry work from the V64digital carpenters site",
    coverLine: "Made to fit, built to last",
  },
  {
    id: "builders",
    title: "Builders",
    kind: "Home services · Building",
    summary:
      "A builder site covering residential, commercial and renovation work, with project case pages and a clear first step for new enquiries.",
    highlights: [
      "Project-led navigation across residential, commercial and renovation work",
      "Trust and process sections that reduce enquiry friction",
      "One shared component system with the other eight service sites",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    hosting: "V64 Digital",
    liveUrl: "https://builders.v64digital.com/",
    githubUrl: "https://github.com/V64digital",
    image: projectImage("builders", 1),
    images: [projectImage("builders", 1), projectImage("builders", 2)],
    imageAlt: "Residential building project from the V64digital builders site",
    coverLine: "From ground up to finish",
  },
];

export const SKILL_GROUPS = [
  {
    title: "Front-End",
    skills: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Tailwind CSS", "Bootstrap"],
  },
  {
    title: "Back-End",
    skills: ["PHP", "Laravel", "REST APIs", "SQL"],
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "Supabase", "Oracle"],
  },
  {
    title: "Tools & DevOps",
    skills: ["Git", "GitHub", "Docker", "Postman", "Cloudinary", "VS Code"],
  },
  {
    title: "Also used",
    skills: ["Python", "Java", "Flutter", "Flask"],
  },
] as const;

export type Skill = (typeof SKILL_GROUPS)[number]["skills"][number];

export const EXPERIENCE = [
  {
    title: "Senior Web Developer",
    org: "V64 Digital",
    period: "2024 – Present",
    detail: "Nigeria · Remote-first",
    summary:
      "Lead the design, build and ongoing improvement of nine production service websites. Own the shared component system, content structure, contact flows, analytics and release process across the whole portfolio.",
    points: [
      "Architected one reusable React and TypeScript foundation now used by all nine service sites.",
      "Set the visual and interaction standard: mobile-first layouts, accessible components, local imagery and a single V64digital contact system.",
      "Shipped lead-focused enquiry flows with email, phone and WhatsApp routes, plus form validation and clear fallbacks.",
      "Coordinated launches, fixed issues quickly and improved page speed and search visibility after release.",
      "Mentored developers on code review, component reuse and production checklist discipline.",
    ],
  },
  {
    title: "Web Developer / Frontend Lead",
    org: "Independent Client Work",
    period: "2022 – 2024",
    detail: "Remote · Nigeria and international clients",
    summary:
      "Delivered responsive marketing and service websites for small businesses, taking projects from discovery and wireframes through to deployment and handover.",
    points: [
      "Built reusable interface systems that kept multi-page websites consistent and fast to maintain.",
      "Translated business goals into clear information architecture, copy structure and conversion paths.",
      "Integrated forms, analytics, maps and third-party services without compromising page performance.",
      "Worked directly with owners and content teams to launch sites on schedule and keep them updated.",
    ],
  },
  {
    title: "Full-Stack Developer / Contract",
    org: "Product and Agency Teams",
    period: "2020 – 2022",
    detail: "Remote · Project-based",
    summary:
      "Delivered database-backed web features for client products, spanning authentication, REST APIs, dashboards and responsive front ends.",
    points: [
      "Built and consumed REST APIs with server-side validation and role-aware access.",
      "Created dashboards and admin screens that turned raw data into useful day-to-day workflows.",
      "Implemented sign-in, session handling and account flows with a focus on safe defaults.",
      "Collaborated with designers, backend developers and stakeholders in short delivery cycles.",
    ],
  },
  {
    title: "Web Developer / Team Lead",
    org: "Early Career and Mentoring",
    period: "2019 – 2020",
    detail: "Nigeria",
    summary:
      "Started with hands-on front-end work and grew into coordinating small delivery teams, reviewing work and helping newer developers ship confidently.",
    points: [
      "Built responsive pages from design files with careful attention to typography and spacing.",
      "Reviewed pull requests and shared practical habits for debugging and version control.",
      "Learned to balance polish with deadlines, keeping launches reliable and maintainable.",
    ],
  },
] as const;

export const EDUCATION = [
  {
    title: "Civil Engineering",
    org: "Osun State College of Technology",
    period: "ND, National Diploma",
    detail: "Esa-Oke, Osun State, Nigeria",
    logo: ASSETS.schoolLogo,
  },
] as const;

export const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
] as const;
