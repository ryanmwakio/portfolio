export const profile = {
  name: "Ryan Mwakio",
  handle: "ryanmwakio",
  role: "Software Developer",
  title: "Full-stack software engineer",
  email: "ryanmwakio6@gmail.com",
  url: "https://ryanmwakio.vercel.app",
  tagline: "web, mobile & API systems, end to end",
  definition:
    "A full-stack software developer who turns messy business problems into clean, fast and dependable products. I own the whole path: the data model, the API contract, the interface and the pipeline that ships it.",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/ryanmwakio" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ryanmwakio/" },
  { label: "Figma", href: "https://www.figma.com/@ryanmwakio" },
  { label: "Email", href: "mailto:ryanmwakio6@gmail.com" },
];

export const nav = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Stack", href: "/#stack" },
  { label: "Contact", href: "/#contact" },
];

/** Curated definitions: what "Ryan Mwakio, software developer" means in practice. */
export const definitions = [
  {
    term: "Full-stack",
    def: "Comfortable on every layer, from Postgres schemas and queue workers to pixel-tight React and Vue interfaces. No hand-off gaps.",
  },
  {
    term: "Systems thinker",
    def: "Designs the boundaries first: clear API contracts (REST & GraphQL), typed domains and services that scale without a rewrite.",
  },
  {
    term: "Product-minded",
    def: "Builds for the person using it. Booking flows, dashboards and ticketing that feel fast, obvious and trustworthy.",
  },
  {
    term: "Shipper",
    def: "Docker, CI/CD, Nginx, cloud. Code isn't done until it's deployed, monitored and quietly doing its job in production.",
  },
];

export const capabilities = [
  {
    kind: "pixel",
    text: "I build for any kind of business: from early startups to enterprise platforms",
  },
  {
    kind: "toggle",
    text: "I use AI where it speeds things up, never at the cost of code quality",
  },
  {
    kind: "window",
    text: "The whole lifecycle in one pair of hands: architecture, code, DevOps, support",
  },
] as const;

export const process = [
  {
    step: "01",
    title: "Discover",
    copy: "I study your business, users and constraints.",
    items: ["Intro call", "Brief & scope", "Architecture & plan"],
  },
  {
    step: "02",
    title: "Build",
    copy: "Short, visible iterations with working software every week.",
    items: ["Data model & API", "Interface & flows", "Tests & reviews"],
  },
  {
    step: "03",
    title: "Launch",
    copy: "Shipped, monitored and handed over cleanly.",
    items: ["CI/CD & cloud", "Observability", "Support & iteration"],
  },
];

export const services = [
  {
    name: "Web applications",
    detail: "Next.js, Nuxt, React & Vue products: SSR, dashboards, marketplaces, booking flows.",
  },
  {
    name: "APIs & backends",
    detail: "Laravel, NestJS & Node services. REST, GraphQL, WebSockets, queues and payments.",
  },
  {
    name: "Mobile apps",
    detail: "Cross-platform Flutter and React Native apps that share one contract with the web.",
  },
  {
    name: "DevOps & cloud",
    detail: "Docker, Kubernetes, Nginx, GCP. Pipelines that make shipping boring (in a good way).",
  },
];

export const stack = [
  { group: "Frontend", items: ["TypeScript", "React", "Next.js", "Vue", "Nuxt", "Tailwind"] },
  { group: "Backend", items: ["Node.js", "NestJS", "Laravel", "PHP", "Python", "GraphQL"] },
  { group: "Data", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "RabbitMQ"] },
  { group: "Mobile", items: ["Flutter", "React Native", "Dart"] },
  { group: "Ops", items: ["Docker", "Kubernetes", "Nginx", "GCP", "Linux", "Grafana"] },
  { group: "Quality", items: ["Jest", "Cypress", "Postman", "Figma", "Git"] },
];
