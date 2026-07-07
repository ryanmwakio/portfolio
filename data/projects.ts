export interface TechReason {
  name: string;
  reason: string;
}

export interface ProjectImage {
  src: string;
  caption: string;
}

export interface ProjectData {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  category: string;
  tech: string[];
  whyTechStack: TechReason[];
  problem: string;
  inspirations: string[];
  images: ProjectImage[];
  image: string;
  githubUrl?: string;
  demoUrl?: string;
}

export const projects: ProjectData[] = [
  {
    slug: 'pms',
    title: 'PMS — Project Management Suite',
    description: 'Jira-inspired project management UI built with Vue 3 and Tailwind CSS, featuring a Kanban board, sprint planning, backlog, timeline, and real-time collaboration tools.',
    longDescription: 'PMS is a modern project management suite designed to combine the best ideas from Jira, Linear, ClickUp, Notion, and Asana into a single, fast, and approachable UI. Built with Vue 3 and Tailwind CSS, the app covers the full PM workflow — from backlog grooming and sprint planning to Kanban drag-and-drop, Gantt timelines, calendar views, and team workload management. The interface prioritizes speed, clarity, and zero-friction navigation, with a command palette, keyboard shortcuts, and smooth animated interactions throughout.',
    category: 'SaaS / Productivity',
    tech: ['Vue 3', 'Nuxt 3', 'Tailwind CSS', 'Pinia', 'VueUse', 'Tiptap', 'Laravel', 'WebSockets'],
    whyTechStack: [
      { name: 'Vue 3 / Nuxt 3', reason: 'Component composition and SSR give the app instant-feeling navigation and a clean separation between views and state — essential for a multi-view PM tool.' },
      { name: 'Tailwind CSS', reason: 'Rapid, consistent styling across dozens of components — cards, sidebars, modals, and status badges — without growing a large custom CSS codebase.' },
      { name: 'Pinia', reason: 'Lightweight, intuitive state management for boards, sprints, and real-time issue updates across the app.' },
      { name: 'VueUse', reason: 'Composable utilities for drag-and-drop interactions, keyboard shortcuts, scroll behaviour, and responsive layout detection.' },
      { name: 'Tiptap', reason: 'Rich-text editor for issue descriptions, comments, and inline documentation — supports Markdown, code blocks, and @mentions.' },
      { name: 'Laravel', reason: 'Structured REST and WebSocket backend handling authentication, project data, automation rules, and queue-driven notifications.' },
      { name: 'WebSockets (Laravel Reverb)', reason: 'Live board updates, presence indicators, and real-time notifications so teams always see the latest issue state without refreshing.' },
    ],
    problem: 'Teams managing complex projects were stuck choosing between Jira\'s power-but-complexity and simpler tools that couldn\'t scale. PMS bridges that gap — delivering enterprise-grade features inside a UI that feels as quick and pleasant as a consumer app.',
    inspirations: [
      'Linear\'s keyboard-first, zero-latency feel for issue management.',
      'ClickUp\'s flexible multi-view approach (Board, List, Timeline, Calendar).',
      'Notion\'s rich-text editing and nested documentation inside tasks.',
      'Jira\'s sprint and backlog workflow for structured Agile delivery.',
      'Asana\'s timeline and dependency visualisation for project planning.',
    ],
    images: [
      { src: '/images/pms1.png', caption: 'Kanban board — drag-and-drop columns with WIP limits, swimlanes, and card preview drawers.' },
      { src: '/images/pms2.png', caption: 'Sprint planning — backlog management, story point estimation, and capacity tracking.' },
      { src: '/images/pms3.png', caption: 'Issue detail — rich-text editor, checklists, subtasks, watchers, and full activity timeline.' },
      { src: '/images/pms4.png', caption: 'Timeline / Gantt view — task durations, dependency lines, milestones, and zoom controls.' },
      { src: '/images/pms5.png', caption: 'Team dashboard — workload chart, velocity, burndown, and upcoming deadline widgets.' },
    ],
    image: '/images/pms1.png',
    demoUrl: 'https://pms-eosin-seven.vercel.app',
  },
  {
    slug: 'estatecore',
    title: 'EstateCore',
    description: 'Modern property operations platform connecting renters, buyers, and property teams through verified listings and transparent workflows.',
    longDescription: 'EstateCore is a modern property operations platform designed to make real estate workflows feel clear and human. It helps renters discover listings, buyers evaluate opportunities, and property teams manage operations with trusted data and streamlined collaboration.',
    category: 'SaaS / Real Estate',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
    whyTechStack: [
      { name: 'Next.js', reason: 'Fast, modern frontend with server-side rendering and a strong developer experience for a polished marketing site and product experience.' },
      { name: 'TypeScript', reason: 'Safer application logic for complex listing and workflow data across the platform.' },
      { name: 'Tailwind CSS', reason: 'Rapid UI development for a calm, modern experience across desktop and mobile.' },
      { name: 'Node.js', reason: 'Reliable API layer for property operations, listings, and workflow automation.' },
      { name: 'PostgreSQL', reason: 'Structured data storage for listings, users, workspaces, and property relationships.' },
    ],
    problem: 'Property teams and buyers needed a more trustworthy and scalable way to discover properties, manage workflows, and coordinate operations without relying on fragmented tools or confusing processes.',
    inspirations: [
      'Modern real estate portals for discovery and trust.',
      'SaaS dashboards that prioritize clarity and speed.',
      'Property operations workflows that need a calm, scalable experience.',
    ],
    images: [
      { src: '/images/estatecore1.png', caption: 'Hero experience — modern property journey and clear messaging.' },
      { src: '/images/estatecore2.png', caption: 'Property discovery — listings presented with clarity and trust.' },
      { src: '/images/estatecore3.png', caption: 'Operations workflow — tools for teams managing listings and portfolios.' },
      { src: '/images/estatecore4.png', caption: 'Multi-workspace experience — tailored views for different teams.' },
      { src: '/images/estatecore5.png', caption: 'Booking and leasing flow — simplified processes for users.' },
      { src: '/images/estatecore6.png', caption: 'Growth and onboarding — scalable experience for expanding teams.' },
      { src: '/images/estatecore7.png', caption: 'Platform overview — a unified property operations experience.' },
    ],
    image: '/images/estatecore1.png',
    demoUrl: 'https://estatecore-one.vercel.app/',
  },
  {
    slug: 'tms-global',
    title: 'TMS Global',
    description: 'Travel platform for hotels, tours, transport, and restaurants across Africa, the Middle East, and Asia.',
    longDescription: 'TMS Global is a travel booking experience that brings hotels, tours, transport, and restaurants into one seamless platform for travelers exploring multiple destinations. It focuses on discovery, convenience, and a polished booking journey across regions.',
    category: 'Travel / Booking',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
    whyTechStack: [
      { name: 'Next.js', reason: 'Fast, modern frontend experience for a highly visual travel booking journey.' },
      { name: 'TypeScript', reason: 'Reliable application logic for booking flows, search, and destination content.' },
      { name: 'Tailwind CSS', reason: 'Flexible UI styling for rich travel cards, destination pages, and responsive layouts.' },
      { name: 'Node.js', reason: 'Scalable API layer for search, listings, and booking-related services.' },
      { name: 'PostgreSQL', reason: 'Strong structure for properties, tours, transports, and booking records.' },
    ],
    problem: 'Travelers and travel operators needed a centralized way to browse and book hotels, tours, transport, and dining options across multiple regions without friction.',
    inspirations: [
      'Modern travel marketplaces for discovery and booking.',
      'Destination-first travel experiences with clear recommendations.',
      'Multiservice booking flows that feel simple, trustworthy, and fast.',
    ],
    images: [
      { src: '/images/tms1.png', caption: 'Hero experience — destination-focused travel discovery.' },
      { src: '/images/tms2.png', caption: 'Search and booking entry points for trips and stays.' },
      { src: '/images/tms3.png', caption: 'Experience discovery — curated hotels, tours, and activities.' },
      { src: '/images/tms4.png', caption: 'Destination highlights and regional recommendations.' },
      { src: '/images/tms5.png', caption: 'Traveler-focused product cards and booking options.' },
      { src: '/images/tms6.png', caption: 'Conversion-oriented final journey for exploration and signup.' },
    ],
    image: '/images/tms1.png',
    demoUrl: 'https://tms-dun.vercel.app/',
  },
  {
    slug: 'ecommerce-b2b-platform',
    title: 'Ecommerce B2B Platform',
    description: 'Scalable B2B ecommerce platform built with Laravel, Vue, Nuxt, and Docker.',
    longDescription: 'A full-featured B2B ecommerce platform enabling wholesale buyers and suppliers to manage orders, inventory, and pricing at scale. The platform supports multi-vendor workflows, bulk ordering, and integrated payment flows.',
    category: 'Full Stack',
    tech: ['Laravel', 'Vue', 'Nuxt', 'Docker'],
    whyTechStack: [
      { name: 'Laravel', reason: 'Robust backend with Eloquent ORM, queues, and API resources for reliable B2B business logic and scalability.' },
      { name: 'Vue / Nuxt', reason: 'Component-based frontend with SSR for SEO and fast product catalog browsing; Nuxt for structure and performance.' },
      { name: 'Docker', reason: 'Consistent dev and deployment environments and easy scaling of app and services.' },
    ],
    problem: 'B2B buyers and suppliers needed a single platform to handle bulk orders, tiered pricing, and order history instead of relying on spreadsheets and email.',
    inspirations: [
      'Alibaba and other B2B marketplaces for discovery and ordering flows.',
      'Modern SaaS dashboards for clear analytics and order management.',
      'Ecommerce best practices for checkout, cart, and inventory visibility.',
    ],
    images: [
      { src: '/images/p-2-1.png', caption: 'Catalog & discovery — fast browsing for B2B buyers.' },
      { src: '/images/p-2-2.png', caption: 'Order management — clear status and history.' },
      { src: '/images/p-2-3.png', caption: 'Checkout — trust, clarity, and speed for bulk ordering.' },
      { src: '/images/p-2-4.png', caption: 'Admin — manage products, orders, and users efficiently.' },
      { src: '/images/p-2-5.png', caption: 'Tech stack — rationale for each technology choice.' },
      { src: '/images/p-2-6.png', caption: 'Challenges — key technical hurdles and solutions.' },
    ],
    image: '/images/project1.png',
    demoUrl: 'https://vietnamfactoryb2b.com/',
  },
 
  {
    slug: 'ticketing-system',
    title: 'General ticketing',
    description: 'Ticketing system built with Laravel, Vue, and Javascript.',
    longDescription: 'An event ticketing platform where organizers can create events, set pricing, and manage capacity. Attendees can browse events, purchase tickets, and receive confirmations with integrated payment processing.',
    category: 'Full Stack',
    tech: ['Laravel', 'Vue', 'Javascript', 'Payment Gateway'],
    whyTechStack: [
      { name: 'Laravel', reason: 'Rapid development of auth, payments, and email; strong ecosystem for integrations.' },
      { name: 'Vue', reason: 'Reactive UI for seat selection, cart, and checkout without full page reloads.' },
      { name: 'Payment Gateway', reason: 'Secure, compliant payment handling and reconciliation for ticket sales.' },
    ],
    problem: 'Event organizers needed a simple way to sell tickets online, control capacity, and handle payments without relying on generic forms or manual tracking.',
    inspirations: [
      'Eventbrite and Ticketmaster for event discovery and purchase flows.',
      'Ecommerce checkout patterns for clarity and trust.',
      'Dashboard-style tools for organizers to manage events and sales.',
    ],
    images: [
      { src: '/images/p-3-1.png', caption: 'Event discovery — conversion-focused event listing.' },
      { src: '/images/p-3-2.png', caption: 'Purchase flow — ticket selection and checkout.' },
      { src: '/images/p-3-3.png', caption: 'Admin view — sales tracking and capacity management.' },
      { src: '/images/p-3-4.png', caption: 'Tech stack — rationale for each technology choice.' },
      { src: '/images/p-3-5.png', caption: 'Challenges — key technical hurdles and solutions.' },
    ],
    image: '/images/p-3-1.png',
    demoUrl: 'https://ticketsasa.com/',
  },
  {
    slug: 'real-estate-api',
    title: 'Real estate API',
    description: 'Real estate API built with Node.js, Express, MySQL, and REST APIs.',
    longDescription: 'A REST API for real estate listings: properties, search, filters, and CRUD operations. Serves web and mobile clients and supports structured data for locations, amenities, and media.',
    category: 'Backend / API',
    tech: ['Node.js', 'Express', 'MySQL', 'REST APIs'],
    whyTechStack: [
      { name: 'Node.js / Express', reason: 'Lightweight, fast backend well-suited for I/O-heavy APIs and real-time features.' },
      { name: 'MySQL', reason: 'Relational model for properties, locations, and relationships with strong query and indexing support.' },
      { name: 'REST', reason: 'Clear, stateless API contract that any client can consume with standard HTTP and JSON.' },
    ],
    problem: 'Property platforms and apps needed a single, reliable API to list and search properties, manage data, and keep listing information consistent across channels.',
    inspirations: [
      'RESTful API design principles for clarity and predictability.',
      'Real estate portals for data models (listings, filters, locations).',
      'Documentation-first APIs for easier integration by third parties.',
    ],
    images: [
      { src: '/images/project4.png', caption: 'API overview — endpoints and usage patterns.' },
      { src: '/images/project4.png', caption: 'Search & filters — predictable REST query design.' },
      { src: '/images/project4.png', caption: 'Data model — properties, locations, and media.' },
    ],
    image: '/images/project4.png',
    demoUrl: 'https://urbancribs.onrender.com/',
  },
  {
    slug: 'modern-web-application',
    title: 'Event Ticketing System',
    description: 'Modern web application built with Next.js, Nest.js, and GraphQL.',
    longDescription: 'A full-stack application with a Next.js frontend, Nest.js API, and GraphQL layer. Includes a Flutter mobile app for cross-platform access, with shared types and consistent APIs.',
    category: 'Full Stack',
    tech: ['Next.js', 'TypeScript', 'Nest.js', 'Flutter', 'GraphQL', 'Docker'],
    whyTechStack: [
      { name: 'Next.js', reason: 'SSR, API routes, and strong DX for a fast, SEO-friendly web app.' },
      { name: 'Nest.js', reason: 'Structured backend with dependency injection, modules, and easy integration with GraphQL.' },
      { name: 'GraphQL', reason: 'Single endpoint and flexible queries so web and mobile clients request only the data they need.' },
      { name: 'Flutter', reason: 'One codebase for iOS and Android with consistent UI and performance.' },
      { name: 'Docker', reason: 'Reproducible builds and deployment for all services.' },
    ],
    problem: 'The product required a responsive web app, a mobile app, and a scalable API—all with shared business logic and a clear contract between frontend and backend.',
    inspirations: [
      'JAMstack and modern full-stack patterns for separation of concerns.',
      'GraphQL ecosystems for type-safe, efficient APIs.',
      'Cross-platform mobile frameworks for reaching both iOS and Android users.',
    ],
    images: [
      { src: '/images/p-1-1.png', caption: 'Overview — core user journey and main navigation.' },
      { src: '/images/p-1-2.png', caption: 'Details — states, interactions, and data presentation.' },
      { src: '/images/p-1-3.png', caption: 'System — layout decisions and information hierarchy.' },
      { src: '/images/p-1-4.png', caption: 'Mobile — consistent experience across platforms.' },
      { src: '/images/p-1-5.png', caption: 'API — GraphQL schema and example queries.' },
      { src: '/images/p-1-6.png', caption: 'Tech stack — rationale for each technology choice.' },
      { src: '/images/p-1-7.png', caption: 'Challenges — key technical hurdles and solutions.' },
      { src: '/images/p-1-8.png', caption: 'Future — potential improvements and next steps.' },
    ],
    image: '/images/p-1-1.png',
    demoUrl: 'https://tickit-frontend.vercel.app/',
  },
];

export function getProjectBySlug(slug: string): ProjectData | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}
