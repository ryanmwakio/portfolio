# ryanmwakio.vercel.app

Live at **[ryanmwakio.vercel.app](https://ryanmwakio.vercel.app)**

Portfolio of **Ryan Mwakio**, a full-stack software developer building web, mobile and API systems end to end.

> Software *engineered*: from a first commit to a production launch.

## Design

Dark editorial layout: a near-black canvas, one signal red, a tight grotesk (Inter Tight) paired with red italic serif accents (Instrument Serif), pixel-checker backdrops and playful CSS-built objects (a retro terminal, a pocket device, an instant camera). No images are needed for the illustrations; they're all CSS and SVG.

Sections: hero with project strip → about & capabilities → curated definitions → selected work index (hover previews) → "start a conversation" terminal → process & services → toolbox → contact.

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
