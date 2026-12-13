# ryanmwakio.vercel.app

Live at **[ryanmwakio.vercel.app](https://ryanmwakio.vercel.app)**

Portfolio of **Ryan Mwakio**, a full-stack software developer building web, mobile and API systems end to end.

> Software *engineered*: from a first commit to a production launch.

## Design

Dark editorial layout: a near-black canvas, one signal red, a tight grotesk (Inter Tight) paired with red italic serif accents (Instrument Serif), pixel-checker backdrops and playful CSS-built objects (a retro terminal, a pocket device, an instant camera). No images are needed for the illustrations; they're all CSS and SVG.

Sections: hero with project strip → about & capabilities → curated definitions → selected work index (hover previews) → "start a conversation" terminal → process & services → toolbox → contact.

## Flagship: Mova

`/projects/mova` is an immersive case study for **Mova**, an event-ticketing platform (NestJS API, Next.js storefront + organizer console, Flutter app, FastAPI AI service). It has:

- an in-browser **intro film** (`components/mova/MovaFilm.tsx`): 8 timed scenes of kinetic type and real screens, autoplaying in view
- a **scroll-driven journey** (`components/mova/Journey.tsx`): 8 chapters from discovery to check-in, with pinned browser + phone frames that swap screens as you scroll
- 45 screenshots captured from the apps running locally (web via headless Chrome, Android via emulator), in `public/projects/mova/`

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4
- Framer Motion
- `next/font` (Inter Tight, Instrument Serif, JetBrains Mono)

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Structure

```
app/                 # layout, home page, /projects/[slug] case studies
components/          # Hero, About, Work, Conversation, Process, Stack, Contact, Illustrations
data/projects.ts     # project case-study content
lib/site.ts          # profile, definitions, services, stack, socials
public/images/       # project screenshots
```

Content lives in `lib/site.ts` and `data/projects.ts`; edit those to update the site.

The previous version of this portfolio is preserved on the `legacy-v1` branch.
