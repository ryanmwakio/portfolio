/** Mova: the flagship. Screens captured from the real apps running locally (web, Android, console). */

export const MOVA_CORAL = "#ff3b5c";

const w = (name: string) => `/projects/mova/web/${name}.webp`;
const m = (name: string) => `/projects/mova/mobile/${name}.webp`;

export type Frame = { src: string; caption: string };

export type Chapter = {
  id: string;
  no: string;
  title: string;
  accent: string;
  copy: string;
  detail: string;
  web: Frame[];
  mobile: Frame[];
};

export const mova = {
  name: "Mova",
  tagline: "Event ticketing, everywhere.",
  oneLiner:
    "A full event-ticketing platform: storefront, organizer console, Flutter app and an AI triage service, all on one API. Built end to end.",
  role: "Architecture, backend, web, mobile, DevOps",
  platforms: ["Web storefront", "3D stadium seat maps", "Organizer console", "Android & iOS", "REST + WebSocket API", "AI service"],
  stats: [
    { value: 40, suffix: "", label: "backend modules" },
    { value: 40, suffix: "", label: "web feature areas" },
    { value: 354, suffix: "", label: "test files" },
    { value: 8, suffix: "", label: "app languages" },
  ],
  stack: [
    "NestJS 11",
    "Prisma",
    "PostgreSQL + RLS",
    "Redis",
    "BullMQ",
    "Socket.IO",
    "Next.js 16",
    "React 19",
    "TanStack Query",
    "Zod",
    "Tailwind v4",
    "Three.js",
    "Flutter",
    "Riverpod",
    "go_router",
    "FastAPI",
    "M-Pesa · Card · Paystack",
  ],
};

export const surfaces = [
  {
    k: "01",
    name: "Storefront",
    copy: "Discovery by city, category and date, rich event pages, seat maps, a three-step checkout and QR tickets that work offline.",
    img: w("home"),
  },
  {
    k: "02",
    name: "Organizer console",
    copy: "Events, ticket tiers, promo codes, finance, marketing and a live check-in desk with real-time attendance over WebSockets.",
    img: w("attendance"),
  },
  {
    k: "03",
    name: "Mobile app",
    copy: "Flutter app for attendees and door staff: buy, hold and transfer tickets, scan at the gate, sync when the signal drops.",
    img: m("discover"),
  },
  {
    k: "04",
    name: "mova-ai",
    copy: "A FastAPI service that drafts refund and dispute recommendations for staff. Advisory only: it never executes a decision.",
    img: w("orders"),
  },
];

export const chapters: Chapter[] = [
  {
    id: "discover",
    no: "01",
    title: "Find",
    accent: "the night",
    copy: "It starts with a feed that feels like a city at 8pm: spotlight events, trending picks and every category one tap away.",
    detail: "Public discovery API · city & category facets · featured placements",
    web: [
      { src: w("home"), caption: "Storefront: search, category, city and date in one bar" },
      { src: w("spotlight"), caption: "Spotlight carousel and browse by city" },
      { src: w("trending"), caption: "Trending near you, priced in KES" },
      { src: w("discover"), caption: "Discover: filters, sorting and instant results" },
    ],
    mobile: [
      { src: m("discover"), caption: "Tap in. Show up. Never miss out." },
      { src: m("cities"), caption: "Browse by city" },
      { src: m("categories"), caption: "Categories & trending" },
      { src: m("trending"), caption: "Search with filters" },
    ],
  },
  {
    id: "event",
    no: "02",
    title: "Pick",
    accent: "your tickets",
    copy: "Every event page carries the essentials: time, venue, map, gallery and live ticket tiers that know when sales open and close.",
    detail: "Ticket tiers · sales windows · reservations · 3D stadium seat maps (see Stadium mode)",
    web: [
      { src: w("event"), caption: "Midnight Wonderland, live tiers on the right" },
      { src: w("tickets"), caption: "Regular Ticket selected: KES 9,000" },
    ],
    mobile: [
      { src: m("event"), caption: "Event page on Android" },
      { src: m("quantity"), caption: "Quantity sheet" },
      { src: m("tickets"), caption: "2 × Regular: KES 18,000" },
    ],
  },
  {
    id: "signin",
    no: "03",
    title: "Sign",
    accent: "in",
    copy: "Checkout asks you to sign in only when it matters, then drops you straight back where you were. Your reservation is still held.",
    detail: "JWT access + refresh · TOTP MFA · Google sign-in · lockout protection",
    web: [{ src: w("login"), caption: "One login away" }],
    mobile: [
      { src: m("sign-in"), caption: "Sign-in gate keeps your place" },
      { src: m("login"), caption: "Welcome back" },
    ],
  },
  {
    id: "checkout",
    no: "04",
    title: "Check",
    accent: "out",
    copy: "Three clear steps: details, payment, confirmed. Buying for friends? Split the tickets to different names before you pay.",
    detail: "Cart → reservation → order · gifting · per-ticket holders",
    web: [
      { src: w("details"), caption: "Step 1: your details" },
      { src: w("details-filled"), caption: "Ticket and receipt go to your email" },
    ],
    mobile: [
      { src: m("details"), caption: "Your tickets (2)" },
      { src: m("details-filled"), caption: "Send all 2 tickets to me" },
    ],
  },
  {
    id: "pay",
    no: "05",
    title: "Pay",
    accent: "your way",
    copy: "M-Pesa STK push or card behind a single payment-adapter port. The screen waits for the server's confirmation, never the client's word.",
    detail: "PaymentProviderAdapter · webhooks · idempotency · reconciliation sweep",
    web: [
      { src: w("pay-mpesa"), caption: "M-Pesa or card" },
      { src: w("pay-card"), caption: "Card, via the hosted provider" },
      { src: w("pay-mpesa-filled"), caption: "M-Pesa number, ready to prompt" },
      { src: w("pay-waiting"), caption: "Waiting for the provider's confirmation" },
    ],
    mobile: [
      { src: m("pay"), caption: "Payment methods" },
      { src: m("pay-card"), caption: "Card" },
      { src: m("pay-mpesa-filled"), caption: "M-Pesa" },
      { src: m("pay-waiting"), caption: "Approve on your phone" },
    ],
  },
  {
    id: "confirmed",
    no: "06",
    title: "You're",
    accent: "in",
    copy: "Payment lands, the order flips to paid and tickets are issued by a background worker in seconds, with email and SMS on the way.",
    detail: "Outbox events · BullMQ workers · PDF + QR issuance · multi-channel notifications",
    web: [
      { src: w("confirmed"), caption: "Payment successful" },
      { src: w("orders"), caption: "Orders, with status" },
      { src: w("my-tickets"), caption: "My tickets" },
    ],
    mobile: [
      { src: m("paid"), caption: "Payment successful" },
      { src: m("youre-in"), caption: "You're in! 2 tickets issued" },
      { src: m("orders"), caption: "Orders" },
      { src: m("my-tickets"), caption: "Valid tickets, ready" },
    ],
  },
  {
    id: "ticket",
    no: "07",
    title: "Hold",
    accent: "the QR",
    copy: "One QR per ticket, in the app, in the PDF and behind a magic link. Transfer it, add it to your calendar or download it.",
    detail: "Signed access tokens · PDF tickets · transfers · resale · wallet passes",
    web: [
      { src: w("ticket"), caption: "Ticket details & transfer" },
      { src: w("ticket-qr"), caption: "Present at door" },
    ],
    mobile: [
      { src: m("ticket"), caption: "Ticket actions" },
      { src: m("ticket-qr"), caption: "The QR at the door" },
    ],
  },
  {
    id: "door",
    no: "08",
    title: "Walk",
    accent: "right in",
    copy: "At the gate, staff scan or type the ticket. Admitted in a beat, and the organizer's live attendance ticks up in real time.",
    detail: "Check-in stations & devices · offline sync · Socket.IO live attendance",
    web: [
      { src: w("scanner"), caption: "Main Gate, Gate Scanner 01" },
      { src: w("scanner-number"), caption: "Ticket number entered" },
      { src: w("admitted"), caption: "Checked in: SUCCESS" },
      { src: w("attendance"), caption: "Live attendance, updating" },
    ],
    mobile: [],
  },
];

export const film = {
  web: { seatView: w("stadium-seat-view"), bowl: w("stadium-overview"), hero: w("home"), event: w("event"), qr: w("ticket-qr"), admitted: w("admitted"), attendance: w("attendance"), waiting: w("pay-waiting") },
  mobile: {
    discover: m("discover"),
    cities: m("cities"),
    trending: m("trending"),
    tickets: m("tickets"),
    pay: m("pay-mpesa-filled"),
    waiting: m("pay-waiting"),
    youreIn: m("youre-in"),
    myTickets: m("my-tickets"),
    bestSeat: m("stadium-best-seat"),
  },
};

export const allMobile = [
  "discover", "cities", "categories", "trending", "event", "quantity", "tickets", "sign-in", "login", "details",
  "details-filled", "pay", "pay-card", "pay-mpesa-filled", "pay-waiting", "paid", "youre-in", "my-tickets", "ticket", "orders", "account", "ticket-qr",
].map(m);

/** 3D stadium seat selection: a Three.js / React Three Fiber bowl, shared by web and (via WebView) the Flutter app. */
export const stadium = {
  steps: [
    {
      cam: "CAM 01",
      title: "The whole bowl",
      copy: "A 35,000-seat demo arena rendered in real time: tiers, sections, pitch markings and the floodlit night around it.",
      web: w("stadium-overview"),
      mobile: m("stadium-picker"),
    },
    {
      cam: "CAM 02",
      title: "Orbit & tilt",
      copy: "Drag to rotate, scroll or pinch to zoom, arrow keys to tilt. The same scene answers mouse, keyboard and touch.",
      web: w("stadium-orbit"),
      mobile: m("stadium-rotate"),
    },
    {
      cam: "CAM 03",
      title: "Best available",
      copy: "One tap asks the API for the best open seat in your tier, then flies the camera into the stand to show it in red.",
      web: w("stadium-best-seat"),
      mobile: m("stadium-best-seat"),
    },
    {
      cam: "CAM 04",
      title: "View from your seat",
      copy: "Drop into Section 201, Row 3, Seat 15 and see the pitch exactly as you will on match day, before you pay.",
      web: w("stadium-seat-view"),
      mobile: m("stadium-seat-view"),
    },
    {
      cam: "CAM 05",
      title: "Held, then yours",
      copy: "Your seat is held while you check out and released automatically if you walk away. No double-selling, ever.",
      web: w("stadium-selected"),
      mobile: m("stadium-selected"),
    },
  ],
  features: [
    ["Three.js · React Three Fiber · drei", "Thousands of instanced seats at a steady frame rate"],
    ["Venue-layout API", "Layout → zone → row → seat, with live availability"],
    ["Seat holds", "Short-lived holds plus a sweep that releases abandoned seats"],
    ["One scene, two apps", "The Flutter app embeds the same picker through a WebView"],
  ],
  after: [
    { src: w("stadium-checkout"), caption: "VIP seat in the cart: KES 5,000" },
    { src: w("stadium-pay"), caption: "M-Pesa, same checkout as every event" },
    { src: w("stadium-ticket-qr"), caption: "A seated VIP ticket with its own QR" },
  ],
  event: w("stadium-event"),
  credit: "Event cover photo on the Derby Day page: \"Inside the Kasarani Stadium\" by Endesia94, CC BY-SA 4.0, via Wikimedia Commons.",
};
