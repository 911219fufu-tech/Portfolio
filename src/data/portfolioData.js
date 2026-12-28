import unlmedDetail from "../assets/projects/unlmed-detail.png";
import unlmtdCover from "../assets/projects/unlmtd-cover.jpeg";
import readyRecipeCover from "../assets/projects/readyrecipe-cover.jpeg";
import readyRecipeDetail from "../assets/projects/readyrecipe-detail.jpeg";
import sudokuGameCover from "../assets/projects/sudokugame-cover.png";
import sudokuGameDetail from "../assets/projects/sudokugame-detail.png";
import joystickJournalCover from "../assets/projects/joystickjournal-cover.png";
import joystickJournalDetail from "../assets/projects/joystickjournal-detail.png";
import chronosenseCover from "../assets/projects/chronosense-cover.png";
import chronosenseDetail from "../assets/projects/chronosense-detail.png";
import usPoliceCover from "../assets/projects/uspolice.png";
import usPoliceDetail from "../assets/projects/uspolice-detail.png";
import jfBrokerMapCover from "../assets/projects/jfbrokermap-cover.png";
import jfBrokerMapDetail from "../assets/projects/jfbrokermap-detail.png";
import roomieMatchLogo from "../assets/projects/roomiematch-logo.png";
import applynoraLogo from "../assets/projects/applynora-logo.png";
import applynoraHome from "../assets/projects/applynora-home.png";
import mailnoraLogo from "../assets/projects/mailnora-logo.png";
import mailnoraHome from "../assets/projects/mailnora-home.png";
import pikoBentoLogo from "../assets/projects/pikobento-logo.svg";
import pikoBentoHome from "../assets/projects/pikobento-home.jpg";
import pikoBentoSmart from "../assets/projects/pikobento-smart.jpg";
import pikoBentoEditor from "../assets/projects/pikobento-editor.jpg";
import pikoBentoWorkspace from "../assets/projects/pikobento-workspace.jpg";

export const navItems = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About" },
  { path: "/projects", label: "Projects" },
  { path: "/experience", label: "Experience" },
  { path: "/education", label: "Education" },
  { path: "/skills", label: "Skills" },
  { path: "/contact", label: "Contact" },
];

export const heroRoles = [
  "Frontend Developer",
  "UX/UI Designer",
  "Software Engineer",
];

export const galleryItems = [
  {
    title: "City Mornings",
    subtitle: "Noticing rhythm in everyday spaces",
    gradient:
      "linear-gradient(140deg, rgba(255,255,255,0.95), rgba(240,225,209,0.9) 40%, rgba(216,167,177,0.82))",
  },
  {
    title: "Weekend Hikes",
    subtitle: "Nature keeps my work grounded",
    gradient:
      "linear-gradient(145deg, rgba(122,139,122,0.94), rgba(194,211,193,0.8) 55%, rgba(255,255,255,0.95))",
  },
  {
    title: "Coffee Notes",
    subtitle: "Small rituals, clearer thinking",
    gradient:
      "linear-gradient(135deg, rgba(242,234,223,0.96), rgba(216,167,177,0.75) 60%, rgba(255,255,255,0.9))",
  },
  {
    title: "Museum Afternoons",
    subtitle: "Studying composition and pacing",
    gradient:
      "linear-gradient(135deg, rgba(247,244,239,0.95), rgba(225,214,203,0.88) 52%, rgba(122,139,122,0.35))",
  },
  {
    title: "Golden Hour",
    subtitle: "Light, contrast, and restraint",
    gradient:
      "linear-gradient(145deg, rgba(216,167,177,0.92), rgba(248,235,220,0.92) 58%, rgba(255,255,255,0.98))",
  },
  {
    title: "Travel Sketches",
    subtitle: "Different contexts sharpen empathy",
    gradient:
      "linear-gradient(135deg, rgba(255,255,255,0.98), rgba(199,215,203,0.85) 50%, rgba(122,139,122,0.95))",
  },
  {
    title: "Evening Runs",
    subtitle: "Momentum without noise",
    gradient:
      "linear-gradient(145deg, rgba(46,46,46,0.9), rgba(122,139,122,0.75) 45%, rgba(245,243,239,0.82))",
  },
  {
    title: "Street Details",
    subtitle: "Design cues hidden in plain sight",
    gradient:
      "linear-gradient(135deg, rgba(245,243,239,0.95), rgba(233,223,217,0.88) 52%, rgba(216,167,177,0.88))",
  },
];

export const beyondCodingTabs = [
  {
    id: "photography",
    label: "Photography",
    intro:
      "Photography helps me notice composition, contrast, and timing. It is one of the ways I practice visual clarity outside of product work.",
    items: [
      {
        title: "New Orleans",
        caption: "Architecture and warm light",
        gradient:
          "linear-gradient(145deg, rgba(248,240,228,0.98), rgba(216,167,177,0.72) 52%, rgba(255,255,255,0.96))",
      },
      {
        title: "Golden Hour",
        caption: "Soft shadows and calm pacing",
        gradient:
          "linear-gradient(145deg, rgba(255,255,255,0.96), rgba(244,224,198,0.86) 45%, rgba(122,139,122,0.34))",
      },
      {
        title: "Street Rhythm",
        caption: "Patterns hidden in everyday scenes",
        gradient:
          "linear-gradient(135deg, rgba(245,243,239,0.98), rgba(199,215,203,0.82) 50%, rgba(122,139,122,0.95))",
      },
      {
        title: "Quiet Corners",
        caption: "Framing stillness with intention",
        gradient:
          "linear-gradient(145deg, rgba(233,223,217,0.92), rgba(255,255,255,0.96) 52%, rgba(216,167,177,0.72))",
      },
      {
        title: "Window Light",
        caption: "Observing texture and atmosphere",
        gradient:
          "linear-gradient(135deg, rgba(247,244,239,0.96), rgba(225,214,203,0.82) 50%, rgba(122,139,122,0.28))",
      },
      {
        title: "Evening Walks",
        caption: "Small moments that feel cinematic",
        gradient:
          "linear-gradient(145deg, rgba(46,46,46,0.88), rgba(122,139,122,0.72) 46%, rgba(245,243,239,0.8))",
      },
    ],
  },
  {
    id: "travel",
    label: "Travel",
    intro:
      "Travel changes how I read environments. New places sharpen my sense of atmosphere, rhythm, and what makes an experience feel memorable.",
    items: [
      {
        title: "New Orleans",
        note: "Architecture, texture, and light all shape how a place tells its story.",
        gradient:
          "linear-gradient(145deg, rgba(248,235,220,0.96), rgba(216,167,177,0.72) 48%, rgba(255,255,255,0.96))",
      },
      {
        title: "California",
        note: "Openness and calmness remind me that simple layouts often feel strongest.",
        gradient:
          "linear-gradient(145deg, rgba(255,255,255,0.98), rgba(199,215,203,0.86) 52%, rgba(122,139,122,0.94))",
      },
      {
        title: "Taipei",
        note: "Density, pace, and signage offer lessons in information hierarchy.",
        gradient:
          "linear-gradient(145deg, rgba(233,223,217,0.92), rgba(245,243,239,0.98) 45%, rgba(46,46,46,0.24))",
      },
      {
        title: "Weekend Getaways",
        note: "Short trips reset perspective and help me notice what feels intuitive in unfamiliar contexts.",
        gradient:
          "linear-gradient(145deg, rgba(247,244,239,0.96), rgba(216,167,177,0.58) 44%, rgba(122,139,122,0.34))",
      },
    ],
  },
  {
    id: "daily-moments",
    label: "Daily Moments",
    intro:
      "Small routines shape how I think. The quiet parts of the day often influence how I approach clarity, pacing, and attention to detail.",
    items: [
      {
        title: "Baking",
        reflection:
          "Baking helps me slow down and focus on details, a mindset I also bring into design.",
        gradient:
          "linear-gradient(145deg, rgba(248,235,220,0.96), rgba(255,255,255,0.98) 50%, rgba(216,167,177,0.68))",
      },
      {
        title: "Coffee",
        reflection:
          "Coffee and quiet pauses give me space to reset and think more deliberately.",
        gradient:
          "linear-gradient(145deg, rgba(245,243,239,0.96), rgba(225,214,203,0.86) 52%, rgba(122,139,122,0.26))",
      },
      {
        title: "Daily Routines",
        reflection:
          "Simple routines shape how I think about consistency, structure, and calm interfaces.",
        gradient:
          "linear-gradient(145deg, rgba(255,255,255,0.98), rgba(199,215,203,0.76) 48%, rgba(122,139,122,0.92))",
      },
      {
        title: "Quiet Moments",
        reflection:
          "Stillness helps me notice what is essential and remove what is not.",
        gradient:
          "linear-gradient(145deg, rgba(233,223,217,0.9), rgba(255,255,255,0.98) 52%, rgba(216,167,177,0.68))",
      },
    ],
  },
  {
    id: "design-inspiration",
    label: "Design Inspiration",
    intro:
      "I draw design inspiration from atmosphere, composition, and how subtle details shape emotion and usability.",
    items: [
      {
        title: "Golden Hour",
        note: "Light and restraint",
      },
      {
        title: "Typography",
        note: "Tone through spacing and weight",
      },
      {
        title: "Micro Interactions",
        note: "Small feedback, clear intent",
      },
      {
        title: "Color & Mood",
        note: "Warm systems that stay calm",
      },
      {
        title: "Minimal Interfaces",
        note: "Less noise, stronger hierarchy",
      },
      {
        title: "Street Details",
        note: "Useful patterns hidden in plain sight",
      },
    ],
  },
];

export const projects = [
  {
    slug: "applynora",
    title: "Applynora",
    subtitle: "AI-Powered Job Search & Application Management Platform",
    discipline: "Fullstack",
    track: "Full-Stack Web Application",
    cardMeta: "In Development — Deployment in Progress",
    contextLabel: "In Development — Deployment in Progress",
    cardImage: applynoraLogo,
    cardImageVariant: "logo",
    cardImageBackground: "#ffffff",
    image: applynoraHome,
    imageVariant: "contain",
    imageAlt: "Applynora landing page with the headline Your next chapter, in focus.",
    imageCaption: "Landing page — current development preview.",
    shortDescription:
      "An AI-powered job search platform for CS students featuring automated job aggregation, intelligent resume matching, bilingual resume tailoring, and application tracking.",
    detailDescription: "AI-Powered Job Search & Application Management Platform",
    overviewStatement:
      "Applynora is a full-stack job search platform designed for computer science students seeking internships and new graduate opportunities.",
    overviewSupporting:
      "It brings job discovery, AI-powered resume matching, resume tailoring, and application tracking into one centralized workspace. The platform supports English and Traditional Chinese, helping students manage their job search more efficiently across the US and Taiwan.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Redis", "BullMQ", "Google Gemini API"],
    tools: [
      "Next.js", "React", "TypeScript", "PostgreSQL", "Prisma", "Redis", "BullMQ",
      "Google Gemini API", "Better Auth", "S3-compatible Storage", "Docker",
      "GitHub Actions", "Vitest", "Playwright",
    ],
    features: [
      "Search jobs automatically collected from 10 company career boards through Greenhouse, Lever, and Ashby.",
      "Compare a resume with a job description and get personalized suggestions from Google Gemini.",
      "Extract text from a PDF resume, edit it in English or Traditional Chinese, manage versions, and export a tailored PDF.",
      "Track applications, interviews, and offers on an interactive Kanban board.",
      "Stay on top of follow-ups with automated reminders, notifications, and email digests.",
      "Sign in with Google OAuth and keep resumes private with owner-only access.",
    ],
    implementationLabel: "Technical Highlights",
    implementation: [
      {
        title: "Web and worker services",
        body: "I separated the Next.js web app and background worker in a TypeScript monorepo so scheduled tasks run independently of web requests.",
      },
      {
        title: "Asynchronous job processing",
        body: "Redis and BullMQ queue background tasks, schedule daily job imports, and retry failed syncs.",
      },
      {
        title: "AI integration",
        body: "I integrated the Gemini API with structured outputs for resume feedback, usage limits to control demand, and caching to avoid repeat requests.",
      },
      {
        title: "Relational data and file storage",
        body: "I modeled users, jobs, applications, and resume versions in PostgreSQL with Prisma ORM. Private PDFs live in S3-compatible storage.",
      },
      {
        title: "Automated testing and CI",
        body: "I set up continuous integration with GitHub Actions. The Vitest suite has 227 passing unit tests, and Playwright covers end-to-end workflows.",
      },
      {
        title: "Deployment",
        body: "I containerized the web and worker services with Docker and prepared Railway deployment configurations.",
      },
    ],
    reflectionLabel: "The Problem",
    reflectionLead:
      "When applying in both the US and Taiwan, students need to keep track of which resume they sent, in which language, and when to follow up.",
    reflectionSupporting:
      "Applynora lets students compare their resume with a posting, save a tailored version in either language, and track the application without switching between career sites, documents, and spreadsheets.",
    reflectionTags: [],
    actionButtons: [
      {
        label: "GitHub (access required)",
        href: "https://github.com/911219fufu-tech/Applynora",
        variant: "primary",
      },
    ],
  },
  {
    slug: "pikobento",
    title: "PikoBento",
    subtitle: "Privacy-First Digital Toolbox & Workflow Automation Platform",
    discipline: "Fullstack + Frontend",
    track: "Workflow Automation",
    cardMeta: "Live — Public Beta",
    contextLabel: "Live — Public Beta",
    cardImage: pikoBentoLogo,
    cardImageVariant: "logo",
    cardImageBackground: "#ffffff",
    image: pikoBentoHome,
    imageVariant: "contain",
    imageAlt: "PikoBento homepage with tool search, file selection, and a Smart Bento workflow prompt.",
    imageCaption: "Find a tool, drop in a file, or describe a workflow in everyday language.",
    shortDescription:
      "A privacy-first productivity platform featuring 114 browser-based tools, natural-language workflow automation, and professional workspaces for document processing, image editing, and everyday business tasks.",
    metaDescription:
      "Explore PikoBento, a public beta with 114 browser-based tools, local workflow automation, and a private feedback API.",
    detailDescription: "Privacy-First Digital Toolbox & Workflow Automation Platform",
    overviewLabel: "Project Overview",
    overviewStatement:
      "PikoBento is a privacy-first productivity platform that brings 114 tools across 13 categories into a unified browser-based workspace.",
    overviewSupporting:
      "It enables users to process PDFs, edit images, extract text, convert documents, perform calculations, and automate repetitive tasks without creating an account or uploading files to a processing server.",
    overviewDetails: [
      "The platform features Smart Bento, a multilingual natural-language workflow builder that translates user requests into customizable automation pipelines. Dedicated professional workspaces also support real estate agents, online sellers, and freelancers with industry-specific productivity tools.",
      "PikoBento supports English, Traditional Chinese, and Simplified Chinese and is currently available as a public beta.",
    ],
    solutions: [
      {
        title: "Keeping private documents on the device",
        body: "Combining contracts and numbering pages can involve uploading the same documents to multiple sites. I built a browser-based pipeline that passes each result directly to the next step.",
      },
      {
        title: "Reusing a sequence of tasks",
        body: "A new batch of listing photos needs the same edits as the last one. Agents can save the steps once, then resize, watermark, and package the next batch in one run.",
      },
    ],
    solutionPreview: {
      image: pikoBentoSmart,
      alt: "Smart Bento translates “Merge PDFs, add page numbers” into two steps with a PDF output.",
      caption: "Smart Bento uses local rules to turn a request into steps the user can review before choosing files.",
    },
    features: [
      "Describe a task in any supported language, then drag and drop steps in the workflow editor.",
      "Save a reusable workflow and run it on a batch of files with One-Click Bento.",
      "Edit PDFs and images, convert documents, and extract text with optical character recognition (OCR).",
      "Generate business documents, manage clients, track quotes, and review income reports in professional workspaces.",
      "Find tools with typo-tolerant search, synonyms, and recommendations by occupation.",
      "Switch languages, use dark mode, work offline with cached tools, and rate tools or send beta feedback.",
    ],
    featurePreview: {
      image: pikoBentoWorkspace,
      alt: "Real Estate Bento with batch photo processing, an optional watermark, and ZIP output.",
      caption: "Real Estate Bento prepares a batch of listing photos for a single ZIP download.",
    },
    implementationLabel: "System Architecture",
    implementation: [
      {
        title: "Shared tool registry",
        body: "I designed a type-safe registry that drives navigation, search, workflow compatibility, and SEO metadata across all 114 tools.",
      },
      {
        title: "Local workflow engine",
        body: "A multilingual, rule-based parser maps requests to editable steps. It validates inputs and checks that each tool can consume the previous step’s output.",
      },
      {
        title: "Browser processing and storage",
        body: "Web Workers and WebAssembly keep intensive tasks off the main thread. Zustand manages interface state, while IndexedDB and localStorage persist data on the device.",
      },
      {
        title: "Feedback API",
        body: "Next.js Route Handlers validate feedback with Zod and save it to private Vercel Blob storage. File processing stays separate from this API.",
      },
    ],
    implementationPreview: {
      image: pikoBentoEditor,
      alt: "Workflow editor showing compatible PDF tools, a merge step, and page numbering settings.",
      caption: "The editor shows compatible tools and lets users adjust individual steps before running a workflow.",
    },
    technicalHighlights: [
      {
        title: "On-demand document processing",
        body: "I load PDF.js, pdf-lib, and Tesseract.js on demand for PDF rendering, editing, and OCR. Service Workers selectively cache resources for offline use.",
      },
      {
        title: "Multilingual delivery",
        body: "I generated 552 static content pages with localized metadata and 540 sitemap entries across three languages.",
      },
      {
        title: "Opt-in analytics",
        body: "Anonymous aggregate counts show which tasks users finish and which searches return no results, helping identify gaps in tool discovery.",
      },
    ],
    tech: ["Next.js", "TypeScript", "Web Workers", "WebAssembly", "Vercel Blob"],
    stackGroups: [
      { title: "Interface and state", tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zustand"] },
      { title: "Browser processing", tools: ["Web Workers", "WebAssembly", "IndexedDB", "Service Workers", "Tesseract.js", "PDF.js", "pdf-lib"] },
      { title: "API and analytics", tools: ["Zod", "Vercel Blob", "Vercel Web Analytics"] },
      { title: "Testing and delivery", tools: ["Vitest", "Playwright", "GitHub Actions", "Vercel"] },
    ],
    reflectionLabel: "Testing & Deployment",
    reflectionLead:
      "I automated 372 unit tests and 186 browser tests with Vitest, Playwright, and GitHub Actions.",
    reflectionSupporting:
      "The browser suite includes 148 end-to-end tests in Chrome and 38 cross-browser release tests. Vercel deploys the production site through its GitHub integration.",
    reflectionTags: [],
    actionButtons: [
      { label: "Live Demo", href: "https://pikobento.vercel.app/", variant: "primary" },
      { label: "GitHub (access required)", href: "https://github.com/911219fufu-tech/PikoBento", variant: "secondary" },
    ],
  },
  {
    slug: "mailnora",
    title: "Mailnora",
    subtitle: "Intelligent Email Management & Inbox Automation Platform",
    discipline: "Fullstack",
    track: "Full-Stack Web Application",
    cardMeta: "Live Demo — Private Beta",
    contextLabel: "Live Demo — Private Beta",
    contextBadges: ["Dec 2026"],
    cardImage: mailnoraLogo,
    cardImageVariant: "logo",
    cardImageBackground: "#ffffff",
    image: mailnoraHome,
    imageVariant: "contain",
    imageAlt: "Mailnora landing page with the headline A cleaner inbox. A smarter assistant.",
    imageCaption: "Landing page — live interactive demo and private beta access.",
    shortDescription:
      "A full-stack Gmail management platform featuring personalized email classification, smart bulk cleanup, automated organization, and digital wallets for travel bookings, tickets, and receipts.",
    detailDescription: "Intelligent Email Management & Inbox Automation Platform",
    metaDescription:
      "Explore Mailnora, Joyce Fu’s full-stack Gmail organizer. Try bulk cleanup, personalized inbox rules, and digital wallets with sample emails, no sign-in required.",
    overviewStatement:
      "Mailnora helps Gmail users clear inbox clutter while protecting important messages and keeping travel plans, tickets, and receipts easy to find.",
    overviewSupporting:
      "The platform combines personalized cleanup recommendations, bulk actions, automation rules, and digital wallets. It supports English and Traditional Chinese, with light and dark modes. Visitors can try the interactive demo with sample emails without connecting a Gmail account.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Gmail API", "Google OAuth 2.0"],
    tools: [
      "Next.js", "React", "TypeScript", "PostgreSQL", "Prisma", "Gmail API",
      "Google OAuth 2.0", "Auth.js", "Neon", "Vercel", "Docker", "Vitest", "Playwright",
    ],
    features: [
      "Connect Gmail through Google OAuth 2.0 and sync messages with the Gmail API.",
      "Automatically classify important messages, promotions, and potential cleanup candidates.",
      "Personalize recommendations through feedback, sender preferences, and past cleanup decisions.",
      "Filter messages, group them by sender, preview bulk changes, and undo cleanup actions.",
      "Keep flight confirmations, hotel reservations, event tickets, receipts, and subscriptions in dedicated digital wallets.",
      "Create custom rules to organize incoming mail and schedule recurring cleanups.",
      "Find newsletters and review unsubscribe options in the Unsubscribe Center.",
      "Explore a sample inbox without signing in, or request private beta access to connect a personal Gmail account.",
    ],
    implementationLabel: "Technical Highlights",
    implementation: [
      {
        title: "Gmail synchronization",
        body: "I integrated Google OAuth 2.0 and the Gmail API for mailbox scans, label changes, and reversible cleanup. Incremental syncs and resumable scans avoid fetching the same messages repeatedly.",
      },
      {
        title: "Personalized classification",
        body: "I built a rule-based classifier that evaluates message metadata, keywords, and sender information. Feedback and sender preferences help prevent important mail from being flagged for cleanup.",
      },
      {
        title: "Batch processing",
        body: "I split large scans into batches, ran requests concurrently, and tracked progress. I tested the workflow with 10,000 synthetic emails.",
      },
      {
        title: "Data extraction and digital wallets",
        body: "I extracted reservations, event dates, receipts, and subscription details from emails. Each entry links back to its source so users can check and correct event details.",
      },
      {
        title: "Background jobs and automation",
        body: "I built database-backed jobs with scheduling, retries, and concurrency controls for recurring inbox organization and cleanup.",
      },
      {
        title: "Authentication and privacy",
        body: "I encrypted stored OAuth tokens, managed sessions, and isolated data by account. Protection rules, explicit confirmation, and recovery options guard against accidental removal.",
      },
      {
        title: "Database architecture and deployment",
        body: "I modeled email metadata, preferences, cleanup history, rules, and beta applications with Prisma. I deployed Mailnora on Vercel with a dedicated Neon PostgreSQL database.",
      },
      {
        title: "Automated testing",
        body: "I used Vitest, Playwright, and isolated PostgreSQL databases to test classification, authentication, cleanup, account isolation, and beta access across unit, integration, and end-to-end tests.",
      },
      {
        title: "Demo and private beta access",
        body: "I separated the public demo’s synthetic inbox from Gmail integration. Only users approved through manual beta review can connect a Gmail account.",
      },
    ],
    reflectionLabel: "The Problem",
    reflectionLead:
      "I wanted to clear thousands of emails without losing a flight confirmation, a receipt, or an important personal message.",
    reflectionSupporting:
      "Promotions and newsletters buried the messages I needed. Reviewing mail one conversation at a time took too long, and finding a past purchase meant searching all over again. I built Mailnora so I could preview cleanup decisions in bulk and find reservations and purchases in dedicated wallets.",
    reflectionTags: [],
    actionButtons: [
      { label: "Interactive Demo", href: "https://mailnora.vercel.app/demo", variant: "primary" },
      { label: "Live Website", href: "https://mailnora.vercel.app/", variant: "secondary" },
      { label: "Request Beta Access", href: "https://mailnora.vercel.app/beta", variant: "secondary" },
      {
        label: "GitHub (access required)",
        href: "https://github.com/911219fufu-tech/Mailnora",
        variant: "secondary",
      },
    ],
  },
  {
    slug: "roomiematch",
    title: "RoomieMatch",
    discipline: "Fullstack",
    track: "Full-Stack Web Application | Team Project",
    timeline: "Sep 2026 – Present",
    cardMeta: "Team Project",
    contextLabel: "Team Project",
    contextBadges: ["Sep 2026 – Present"],
    cardImage: roomieMatchLogo,
    image: roomieMatchLogo,
    imageVariant: "logo",
    shortDescription:
      "A team-built roommate discovery app. My contributions focus on profile browsing, housing preference filters, and a clearer search experience.",
    detailDescription:
      "A roommate discovery web application that helps users find potential roommates by location, budget, and pet preferences.",
    overviewStatement:
      "RoomieMatch brings account authentication, roommate profiles, and customizable search filters into one housing discovery workflow.",
    overviewSupporting:
      "This is an ongoing team project. My work focuses on roommate discovery and profile browsing (US-07), search filters (US-12), and usability improvements across search and homepage navigation.",
    tech: ["Python", "Django", "PostgreSQL", "HTML", "CSS", "JavaScript", "Django Templates", "Git/GitHub"],
    features: [
      "Account authentication as part of the team's application.",
      "Roommate discovery and profile browsing.",
      "Search filters for location, budget, and pet preferences.",
      "Empty-state feedback and a clear-filter action to help users refine searches.",
    ],
    implementationLabel: "My Contributions",
    implementation: [
      {
        title: "Roommate discovery · US-07",
        body: "Implemented roommate discovery and profile browsing to help users explore potential roommates.",
      },
      {
        title: "Search filters · US-12",
        body: "Developed filters for location, budget, and pet preferences, with empty-state handling and a clear-filter action.",
      },
      {
        title: "Homepage usability",
        body: "Improved homepage navigation and calls to action to make the discovery workflow easier to find and use.",
      },
      {
        title: "Team collaboration",
        body: "Collaborated through GitHub pull requests, code reviews, and iterative UI improvements.",
      },
    ],
    reflectionLead:
      "My work connects roommate search functionality with clear feedback and navigation.",
    reflectionSupporting:
      "Pull requests, code reviews, and iterative UI improvements are part of how I contribute these changes within the team's shared codebase.",
    reflectionTags: ["Search usability", "Django development", "Team collaboration"],
    githubUrl: "https://github.com/kimberlytsang/RoomieMatch",
  },
  {
    slug: "broker-map",
    title: "JF BrokerMap",
    discipline: "UX/UI + Frontend",
    track: "Product / Internal Tools",
    timeline: "Apr. 2026 - Present",
    cardImage: jfBrokerMapCover,
    cardImageVariant: "logo",
    cardImageBackground: "#ffffff",
    cardLogoCrop: { width: 798, height: 798, viewBox: "155 81 512 284" },
    image: jfBrokerMapDetail,
    shortDescription:
      "A map-based workflow dashboard that helps leasing agents manage properties, pricing, and fragmented information in one unified interface.",
    detailDescription:
      "A UX/UI and frontend dashboard that transforms scattered property data into a structured, interactive workflow for real estate agents.",
    overviewStatement:
      "BrokerMap was designed based on real-world leasing workflows to solve the problem of fragmented information across multiple platforms. Instead of switching between Google Maps, property websites, emails, and personal notes, this system consolidates location, pricing, availability, OP, and personal insights into a single interactive dashboard.",
    tech: ["React", "Mapbox", "Tailwind CSS", "Vite", "LocalStorage"],
    gradient:
      "linear-gradient(145deg, rgba(122,139,122,0.9), rgba(255,255,255,0.96) 50%, rgba(216,167,177,0.85))",
    accent: "rgba(122, 139, 122, 0.35)",
    problem:
      "Leasing agents often work with fragmented information spread across maps, property websites, emails, and personal notes. This makes it difficult to quickly locate buildings, compare options, and make decisions efficiently.",
    features: [
      "Map-based visualization of buildings with interactive markers and spatial context.",
      "Advanced filtering by area, price range, and apartment type for fast decision-making.",
      "Structured building data including pricing, inventory, OP, availability, and contacts.",
      "Personal workflow tools such as notes, favorites, and recently viewed tracking using localStorage.",
      "Linked interactions between map, list, and detail panel for seamless exploration.",
    ],
    implementation: [
      {
        title: "Workflow-driven design",
        body: "Designed the interface around real leasing workflows, prioritizing speed, decision-making, and reduced context switching.",
      },
      {
        title: "Frontend data modeling",
        body: "Structured building data with pricing ranges, inventory details, and operational attributes such as OP and availability to support clear browsing and comparison.",
      },
      {
        title: "Map interaction system",
        body: "Implemented Mapbox with dynamic markers, zoom-based behavior, and synchronized interactions between the map, building list, and detail panel.",
      },
      {
        title: "Local state persistence",
        body: "Used localStorage to preserve user-specific workflow data such as notes, favorites, and recently viewed items without requiring a backend.",
      },
    ],
    actionButtons: [],
    reflectionLead:
      "This project demonstrated how real-world workflows can be translated into a structured product experience through UX thinking and frontend implementation.",
    reflectionSupporting:
      "It also highlighted the value of designing internal tools around speed, context, and decision-making rather than visual complexity alone. If I continued the project, I would extend it with backend integration and real-time data syncing.",
    reflectionTags: ["Product design", "UX/UI", "Frontend development"],
  },
  {
    slug: "chronosense-case-study",
    title: "ChronoSense",
    discipline: "UX/UI",
    track: "UX/Product Projects",
    timeline: "FigBuild 2026 (Mar)",
    cardImage: chronosenseCover,
    image: chronosenseDetail,
    tag: ["Hackathon Project", "FigBuild 2026"],
    shortDescription:
      "A time-awareness app that helps users understand attention patterns and build more intentional workflows.",
    detailDescription:
      "A time-awareness app that reveals attention patterns and supports more intentional workflows.",
    overviewStatement:
      "Built during FigBuild 2026, ChronoSense explores how technology can make subjective time visible by translating attention patterns into real-time feedback. The system helps users recognize focus, distraction, and mental fatigue to support more intentional decision-making.",
    tech: ["Figma", "User Research", "Wireframing", "Design Systems", "Prototyping"],
    gradient:
      "linear-gradient(145deg, rgba(216,167,177,0.92), rgba(255,255,255,0.96) 50%, rgba(122,139,122,0.85))",
    accent: "rgba(122, 139, 122, 0.35)",
    problem:
      "People often lose track of time without understanding why—whether through distraction, lack of focus, or mental fatigue. Most tools focus on scheduling and productivity, but fail to address how time is actually experienced, creating a gap between measured time and perceived time.",
    features: [
      "Real-time visualization of attention states such as focus, distraction, and mental fatigue.",
      "Time perception feedback that helps users understand how time feels in different contexts.",
      "Subtle interventions (music, prompts) to guide users back when attention drifts.",
      "Minimal, non-intrusive interface designed to reduce cognitive load.",
      "Adaptive system that reflects individual time perception patterns.",
    ],
    implementation: [
      {
        title: "Experience design",
        body: "The app was designed to make subjective time visible, translating abstract attention states into intuitive visual feedback.",
      },
      {
        title: "Information mapping",
        body: "Complex signals such as focus and distraction were simplified into clear visual patterns for quick interpretation.",
      },
      {
        title: "Interaction design",
        body: "Interactions were lightweight and non-intrusive, ensuring the system supports awareness without becoming a distraction.",
      },
      {
        title: "Rapid prototyping",
        body: "Developed through fast iterations using Figma Make, enabling quick exploration and refinement of core ideas.",
      },
    ],
    actionButtons: [
      {
        label: "Prototype",
        href: "https://lunar-export-20547076.figma.site/",
        variant: "primary",
      },
      {
        label: "Live Demo",
        href: "https://www.youtube.com/watch?v=Rw9mmFBeTOY",
        variant: "secondary",
      },
      {
        label: "Presentation",
        href: "https://www.figma.com/deck/P7MK7sO1Xe8cqZ4EfJuHhY/ChronoScense?node-id=1-393&t=lRuccJo3JMUgpTgy-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1",
        variant: "secondary",
      },
      {
        label: "Devpost",
        href: "https://devpost.com/software/chronosense",
        variant: "secondary",
      },
    ],
    reflectionLead:
      "This project reinforced the importance of making abstract concepts tangible, translating invisible states like attention and time perception into clear, intuitive experiences.",
    reflectionSupporting:
      "It also emphasized designing for awareness rather than control—creating systems that support users gently without interrupting their natural flow. If I continued the project, I would explore more data-driven validation and refine how feedback adapts to individual behavior patterns over time.",
    reflectionTags: ["Product thinking", "Interaction design", "System design"],
    githubUrl: "",
    liveUrl: "https://www.figma.com/",
  },
  {
    slug: "joystick-journal",
    title: "Joystick Journal",
    discipline: "Fullstack",
    track: "Engineering Projects",
    timeline: "Sep 2024 - Jan 2025",
    cardImage: joystickJournalCover,
    image: joystickJournalDetail,

    shortDescription:
      "A full-stack game review platform that allows users to discover, rate, and share opinions on video games through an interactive and user-friendly interface.",

    detailDescription:
      "A full-stack platform for discovering, reviewing, and sharing video games.",

    overviewStatement:
      "Joystick Journal is an end-to-end product that combines user-centered design with full-stack development, enabling seamless browsing, reviewing, and real-time interaction with game content.",

    tech: ["React", "Node.js", "MySQL", "Tailwind CSS", "REST API"],

    gradient:
      "linear-gradient(145deg, rgba(122,139,122,0.96), rgba(245,243,239,0.9) 58%, rgba(216,167,177,0.82))",

    accent: "rgba(46, 46, 46, 0.2)",

    problem:
      "Many game review platforms are cluttered, difficult to navigate, or lack meaningful interaction, making it hard for users to quickly discover relevant content or share their opinions. There is a need for a platform that balances usability, clarity, and real-time interaction while supporting scalable user-generated content.",

    features: [
      "Interactive rating and review system with real-time feedback.",
      "Search and browse functionality for discovering games efficiently.",
      "User authentication system for personalized experiences.",
      "Responsive and clean UI designed for clarity and ease of use.",
      "Dynamic content updates without page reloads.",
    ],

    implementation: [
      {
        title: "UX / UI design",
        body: "Designed intuitive user flows for browsing, reviewing, and rating games, with a focus on visual hierarchy and clear interaction patterns to enhance usability.",
      },
      {
        title: "Frontend architecture",
        body: "Built a single-page application using React and React Router, enabling dynamic navigation and seamless user interactions across different views.",
      },
      {
        title: "API & data integration",
        body: "Integrated RESTful APIs to handle game data, user interactions, and reviews, ensuring consistent communication between frontend and backend.",
      },
      {
        title: "Backend system",
        body: "Developed backend services using Node.js and Express, implementing authentication, data storage, and database operations with MySQL.",
      },
    ],
    reflectionTitle:
      "This project reinforced the importance of designing systems that balance user experience with scalable architecture, ensuring that interaction flows remain intuitive while the underlying logic stays maintainable.",
    reflectionBody:
      "It also highlighted how frontend and backend decisions are deeply connected—choices in data structure, API design, and state handling directly shape the usability and responsiveness of the product. If I continued the project, I would focus on improving data modeling, expanding features like personalization, and refining performance for larger-scale user interactions.",
    reflectionTags: ["Fullstack thinking", "System design", "Product thinking"],

    githubUrl: "https://github.com/911219fufu-tech/Game-Review-Platform",
    liveUrl: "",
  },
  {
    slug: "unlmtd",
    title: "UNLMTD",
    discipline: "UX/UI",
    track: "UX/Product Projects",
    timeline: "Feb 2025 - Jun 2025",
    cardImage: unlmtdCover,
    image: unlmedDetail,

    shortDescription:
      "A fitness recovery app prototype that helps users understand when to push or rest through clear, data-driven guidance.",

    detailDescription:
      "A UX-driven mobile app prototype that translates complex fitness and recovery data into simple, actionable insights for training decisions.",

    overviewStatement:
      "UNLMTD explores how users can make better training decisions through clearer feedback on their physical condition. Instead of relying on fragmented data or intuition, the experience brings together recovery, hydration, sleep, and activity into a single, understandable system. The goal is not just to track metrics, but to help users interpret them and act with confidence in their daily training routines.",

    tech: ["Figma", "User Research", "Wireframing", "Interaction Design", "Prototyping"],

    gradient:
      "linear-gradient(145deg, rgba(122,139,122,0.92), rgba(255,255,255,0.96) 50%, rgba(46,46,46,0.85))",

    accent: "rgba(122, 139, 122, 0.35)",

    problem:
      "Fitness users often struggle to interpret their physical condition and decide whether to push or rest. While data from wearables exists, it is often fragmented and difficult to translate into clear actions, leading to overtraining, fatigue, or inconsistent progress.",

    features: [
      "Wellness score that summarizes recovery, hydration, sleep, and training readiness.",
      "AI-inspired recovery suggestions such as rest, light activity, or targeted recovery actions.",
      "Adaptive workout recommendations based on current recovery status.",
      "Structured dashboard that allows users to quickly understand their condition at a glance.",
      "Progress tracking with simple insights that connect behavior to performance over time.",
    ],

    implementation: [
      {
        title: "End-to-end experience design",
        body: "Designed the full user journey from onboarding to daily decision-making, ensuring users can quickly understand and act on their condition.",
      },
      {
        title: "Information architecture",
        body: "Simplified complex fitness data into key categories such as recovery, hydration, and training readiness for fast interpretation.",
      },
      {
        title: "Interaction design",
        body: "Created clear, low-friction interactions that guide users toward decisions without overwhelming them with data.",
      },
      {
        title: "UX simplification",
        body: "Focused on translating complex data into actionable insights rather than exposing raw metrics.",
      },
    ],

    actionButtons: [
      {
        label: "Prototype",
        href: "https://www.figma.com/proto/ACsnCxm5Q88YNWgQsbyD6E/UNLMTD_FINAL?node-id=107-249&t=ddcWxLPueAfk4iFg-1&scaling=min-zoom&content-scaling=fixed&page-id=1%3A2&starting-point-node-id=107%3A249&show-proto-sidebar=1",
        variant: "primary",
      },
    ],

    githubUrl: "",
    liveUrl: "https://www.figma.com/",

    reflectionLead:
      "This project reinforced the importance of helping users interpret data rather than simply presenting it.",

    reflectionSupporting:
      "It also highlighted how simplifying complex information into clear, actionable guidance can significantly improve decision-making. If I continued the project, I would validate how users respond to different types of feedback and refine how recommendations adapt over time.",

    reflectionTags: ["Product thinking", "Data-driven UX", "Interaction design"],
  },
  {
    slug: "ready-recipe",
    title: "ReadyRecipe",
    discipline: "UX/UI",
    track: "UX/Product Projects",
    timeline: "Sep. 2024 - Jan. 2025",
    cardImage: readyRecipeCover,
    image: readyRecipeDetail,

    shortDescription:
      "A recipe-to-action web experience that helps users move from discovering meals to planning and selecting ingredients seamlessly.",

    detailDescription:
      "A UX-driven web prototype that connects recipe discovery with planning and ingredient selection in a unified flow.",

    overviewStatement:
      "ReadyRecipe explores how users can move from inspiration to action without friction. Instead of separating browsing, planning, and purchasing, the experience brings them into a single, continuous flow. The system helps users quickly evaluate recipes, understand requirements, and transition directly into ingredient selection, supporting more confident and efficient decision-making.",

    tech: ["Figma", "User Research", "Wireframing", "Interaction Design", "Prototyping"],

    gradient:
      "linear-gradient(145deg, rgba(245,243,239,0.96), rgba(216,167,177,0.9) 48%, rgba(122,139,122,0.85))",

    accent: "rgba(216, 167, 177, 0.35)",

    problem:
      "Users often discover recipes but struggle to translate them into actionable steps, needing to manually track ingredients, plan shopping, and switch between multiple tools. This fragmented process creates friction between inspiration and execution, making cooking less efficient and more cognitively demanding.",

    features: [
      "Integrated flow from recipe discovery to ingredient selection within a single interface.",
      "Clear recipe breakdown with time, difficulty, and required ingredients for quick evaluation.",
      "Ingredient grouping and simplified selection to reduce decision friction.",
      "Clean, structured layout that supports scanning and fast comparison between recipes.",
      "Minimal interaction patterns that prioritize clarity and reduce cognitive load.",
    ],

    implementation: [
      {
        title: "End-to-end experience design",
        body: "Mapped the full journey from discovering a recipe to preparing ingredients, ensuring each step transitions smoothly without context switching.",
      },
      {
        title: "Information architecture",
        body: "Structured recipe data, ingredients, and actions into a clear hierarchy so users can quickly understand requirements and next steps.",
      },
      {
        title: "Interaction design",
        body: "Designed low-friction interactions for ingredient selection and workflow progression, minimizing unnecessary steps.",
      },
      {
        title: "Product thinking",
        body: "Focused on bridging the gap between inspiration and execution by integrating decision-making and action into a single experience.",
      },
    ],

    actionButtons: [
      {
        label: "Prototype",
        href: "https://www.figma.com/proto/rbPVxdxRR8rQU8L2hB6xKl/ReadyRecipe?node-id=1-2&p=f&t=VB95QKlvuJLFbPbJ-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A2",
        variant: "primary",
      },
      {
        label: "Live Demo",
        href: "https://www.youtube.com/watch?v=yXUzOGBmuSI",
        variant: "secondary",
      },
    ],

    githubUrl: "",
    liveUrl: "https://www.figma.com/",

    reflectionLead:
      "This project reinforced the importance of designing complete user journeys rather than isolated screens, focusing on how decisions and actions connect across the experience.",

    reflectionSupporting:
      "It also highlighted the value of reducing friction between inspiration and execution, ensuring users can move forward without unnecessary complexity. If I continued the project, I would explore deeper validation through usability testing and refine how recommendations adapt to different user contexts.",

    reflectionTags: ["Product thinking", "UX strategy", "Interaction design"],
  },
  {
    slug: "us-police-visualization",
    title: "U.S. Police Shooting Data Explorer",
    discipline: "Fullstack",
    track: "Data Visualization",
    timeline: "Sep 2023 - Dec 2023",
    cardImage: usPoliceCover,
    image: usPoliceDetail,

    shortDescription:
      "An interactive data platform that enables users to explore patterns in U.S. police shooting data through dynamic visualizations and filtering.",

    detailDescription:
      "A fullstack web application that transforms raw CSV data into an interactive dashboard with dynamic charts, filtering, and user interaction.",

    overviewStatement:
      "This project explores how data visualization and web technologies can support deeper understanding of complex societal datasets. By building a full data pipeline—from CSV ingestion to MySQL storage and frontend visualization—the system enables users to explore trends, compare variables, and interact with data in real time.",

    tech: ["JavaScript", "Node.js", "MySQL", "Plotly", "HTML", "CSS"],

    gradient:
      "linear-gradient(145deg, rgba(46,46,46,0.92), rgba(255,255,255,0.96) 50%, rgba(122,139,122,0.85))",

    accent: "rgba(46, 46, 46, 0.35)",

    problem:
      "Raw datasets are difficult to interpret without interactive tools. Static charts limit exploration and make it hard for users to identify patterns or relationships across multiple variables.",

    features: [
      "Dynamic chart generation (bar, line, pie) based on user-selected parameters.",
      "Interactive filtering system that allows users to explore different data attributes.",
      "Full data pipeline from CSV ingestion to MySQL database and frontend rendering.",
      "Multi-page web application including login, registration, and data exploration views.",
      "Dashboard-style interface that organizes data insights into a structured layout.",
    ],

    implementation: [
      {
        title: "Data pipeline",
        body: "Imported raw CSV data into MySQL and structured it for efficient querying and visualization.",
      },
      {
        title: "Backend integration",
        body: "Used Node.js (server.js) to connect the database and deliver data dynamically to the frontend.",
      },
      {
        title: "Interactive visualization",
        body: "Implemented dynamic charts using Plotly, enabling users to switch between visualization types and parameters.",
      },
      {
        title: "Frontend system",
        body: "Developed a multi-page interface including login, registration, and dashboard views to support user interaction.",
      },
    ],

    actionButtons: [
      {
        label: "GitHub",
        href: "YOUR_GITHUB_LINK",
        variant: "primary",
      },
    ],

    reflectionLead:
      "This project strengthened my understanding of how data flows through a fullstack system, from raw input to interactive visualization.",

    reflectionSupporting:
      "It also highlighted the importance of designing for exploration, where users can interact with data rather than passively consume it. If I continued the project, I would improve the UI clarity and introduce more advanced filtering and storytelling features.",

    reflectionTags: ["Fullstack", "Data visualization", "System design"],
  },
  {
    slug: "sudoku-game",
    title: "Sudoku Game",
    discipline: "Frontend",
    track: "Engineering Projects",
    timeline: "Jan 2026 - Mar 2026",
    cardImage: sudokuGameCover,
    image: sudokuGameDetail,

    shortDescription:
      "An interactive Sudoku game powered by algorithm-driven puzzle generation and real-time validation.",

    detailDescription:
      "Solve Sudoku with real-time feedback and algorithm-generated puzzles.",

    overviewStatement:
      "This project focuses on building a responsive puzzle experience by combining algorithmic logic with interactive frontend development. It enables users to play dynamically generated Sudoku boards while receiving immediate validation and feedback during gameplay.",

    tech: ["JavaScript", "HTML", "CSS", "Algorithm Design"],

    gradient:
      "linear-gradient(145deg, rgba(46,46,46,0.96), rgba(122,139,122,0.92) 46%, rgba(245,243,239,0.95))",

    accent: "rgba(216, 167, 177, 0.72)",

    problem:
      "Many Sudoku implementations are either static or lack responsive interaction, providing limited feedback and engagement. There is a need for a puzzle experience that combines correct board generation, real-time validation, and smooth interaction to support both usability and logical accuracy.",

    features: [
      "Dynamic Sudoku board generation using a backtracking algorithm.",
      "Real-time validation of user input across rows, columns, and grids.",
      "Interactive UI with immediate visual feedback for correct and incorrect entries.",
      "Multiple difficulty levels with consistent puzzle validity.",
      "Timer and game state tracking to enhance user engagement.",
    ],

    implementation: [
      {
        title: "Algorithm design",
        body: "Implemented a backtracking algorithm to generate valid Sudoku boards, ensuring each puzzle satisfies all constraints while supporting different difficulty levels.",
      },
      {
        title: "Game logic",
        body: "Built validation logic that continuously checks user input against Sudoku rules, enabling real-time feedback without disrupting interaction flow.",
      },
      {
        title: "Frontend interaction",
        body: "Developed an interactive interface using HTML, CSS, and JavaScript, focusing on responsive input handling and clear visual feedback.",
      },
      {
        title: "State management",
        body: "Managed game state including board configuration, timer, and user progress to maintain a smooth and consistent gameplay experience.",
      },
    ],
    reflectionTitle:
      "This project reinforced the importance of translating algorithmic logic into clear and responsive user interactions, ensuring that complex constraint-solving remains intuitive for users.",
    reflectionBody:
      "It highlighted how frontend experience and underlying logic must work together—real-time validation, state management, and feedback design all play a role in making the system feel seamless. If I continued the project, I would refine difficulty balancing, optimize performance for faster puzzle generation, and explore more advanced interaction patterns to enhance user engagement.",
    reflectionTags: ["Algorithmic thinking", "Frontend engineering", "Problem solving"],

    githubUrl: "https://github.com/911219fufu-tech/Sudoku-Game",
    liveUrl: "https://sudoku-game-indol-ten.vercel.app/",
  },
];

export const experienceItems = [
  {
    role: "Frontend Developer Intern",
    organization: "ConnexAI",
    type: "Product Engineering Internship",
    timeline: "May 2026 – Dec 2026",
    summary:
      "Contributed to the ConnexAI HealthPOD web platform, improving HCP profile completion through frontend implementation, form validation, and workflow reliability fixes.",
    highlights: [
      "Improved multi-step onboarding by preventing users from advancing while resume analysis or credential verification was pending.",
      "Fixed education imports, added detailed address-validation feedback, and ensured consistent profile photo display.",
      "Reduced perceived delays between onboarding steps by preloading the next view and replacing blank transitions with a clear loading indicator.",
    ],
    tags: ["Next.js", "React", "TypeScript", "UX quality"],
  },
  {
    role: "Independent Seller / Small Business Operator",
    organization: "Self-employed",
    type: "Independent Business",
    timeline: "2 Years",
    summary:
      "Ran a small business focused on proxy purchasing and fan merchandise, managing customer communication, sourcing, pricing, and fulfillment end to end.",
    highlights: [
      "Handled the full workflow from product sourcing and pricing to customer updates, order tracking, and delivery coordination.",
      "Built practical systems for organizing requests, managing inventory, and keeping operations clear across multiple moving parts.",
      "Strengthened my understanding of customer trust, expectation management, and how operational clarity shapes the overall user experience.",
    ],
    tags: ["Operations", "Customer experience", "Workflow design"],
  },
  {
    role: "Real Estate Leasing",
    organization: "Residential Leasing",
    type: "Client-facing Experience",
    timeline: "May 2026 – Present",
    summary:
      "Work within fast-moving leasing workflows that require organizing fragmented property information, comparing options quickly, and communicating clearly with clients.",
    highlights: [
      "Coordinate property details such as pricing, availability, neighborhood context, and listing differences to support faster decision-making.",
      "Operate in a workflow where information is often scattered across maps, websites, messages, and personal notes.",
      "This experience directly shaped my perspective on internal tools and informed the design direction of JF BrokerMap.",
    ],
    tags: ["Client communication", "Decision-making", "Product insight"],
  },
];

export const educationItems = [
  {
    school: "New York University, Tandon School of Engineering",
    degree: "M.S. in Computer Science",
    gpa: "4.0/4.0",
    duration: "Sep 2025 – May 2027",
    coursework: [
      "Design and Analysis of Algorithms I",
      "Software Engineering I",
      "Computer Networking",
      "Human Computer Interaction",
      "Information Visualization",
      "Application Security",
    ],
    honors: [],
    certifications: [],
    transcriptLinks: [
      {
        label: "NYU Transcript",
        href: "/transcript-nyu.pdf",
      },
    ],
  },
  {
    school: "San Francisco State University / Feng Chia University",
    degree: "B.S. Computer Science (Dual Degree)",
    gpa: "3.9/4.0, Summa Cum Laude",
    duration: "Sep 2021 – May 2025",
    coursework: ["Software Engineering", "Data Structures & Algorithms ", "Web Development"],
    honors: [
      {
        label: "Summa Cum Laude (SFSU)",
        href: "https://commencement.sfsu.edu/sites/default/files/documents/2025-Commencement-Main-Program-Online_accessible.pdf#page=41",
      },
      {
        label: "Academic Excellence Award (Ranked 1st in Department, FCU)",
        href: "https://commencement.fcu.edu.tw/114award/",
      },
      {
        label: "Dean’s List (5 semesters)",
        details: [
          "Dean’s List, SFSU, Fall 2023",
          "Dean’s List, SFSU, Spring 2024",
          "Dean’s List, SFSU, Fall 2024",
          "Dean’s List, FCU, Spring 2023",
          "Scholarship, FCU, Spring 2023",
        ],
      },
    ],
    certifications: ["AWS Academy Cloud Foundations (AWS)"],
    transcriptLinks: [
      {
        label: "SFSU Transcript",
        href: "/transcript-sfsu.pdf",
      },
      {
        label: "FCU Transcript",
        href: "/transcript-fcu.pdf",
      },
    ],
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    emphasis: "Primary Focus",
    items: [
      "React",
      "Next.js",
      "JavaScript (ES6+)",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Responsive Design",
      "Cross-Browser Compatibility",
      "State Management",
      "Component-Based Architecture",
    ],
  },
  {
    title: "Backend",
    emphasis: "Supporting Experience",
    items: [
      "Node.js",
      "Express.js",
      "RESTful APIs",
      "MySQL",
      "API Design",
      "Data Modeling",
      "Authentication",
      "Backend Integration",
    ],
  },
  {
    title: "Design",
    emphasis: "Differentiator",
    items: [
      "Figma",
      "Wireframing",
      "Prototyping",
      "Design Systems",
      "Design-to-Code Workflow",
      "Pixel-Perfect Implementation",
    ],
  },
  {
    title: "Additional",
    emphasis: "Breadth",
    items: [
      "Python",
      "Java",
      "C/C++",
      "Git",
      "GitHub",
      "Linux",
      "Basic Security (Kali Linux, Pen Testing)",
    ],
  },
];

export const contactLinks = [
  {
    type: "email",
    label: "Email",
    value: "jf5456@nyu.edu",
    href: "mailto:jf5456@nyu.edu",
  },
  {
    type: "phone",
    label: "Phone",
    value: "+1 (628) 488-2511",
    href: "tel:+16284882511",
  },
  {
    type: "linkedin",
    label: "LinkedIn",
    value: "linkedin.com/in/joycefu",
    href: "https://www.linkedin.com/in/joyce-fu-30a6b7288/",
  },
];
