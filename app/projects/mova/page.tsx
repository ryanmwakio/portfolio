import type { Metadata } from "next";
import Link from "next/link";
import MovaFilm, { FILM_SECONDS } from "@/components/mova/MovaFilm";
import Journey from "@/components/mova/Journey";
import Stadium from "@/components/mova/Stadium";
import { MovaHero, ScreenWall, Surfaces, UnderTheHood } from "@/components/mova/MovaSections";
import { MOVA_CORAL } from "@/lib/mova";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Mova: Event ticketing, everywhere | Ryan Mwakio",
  description:
    "Flagship project: a full event-ticketing platform (storefront, organizer console, Flutter app, AI triage) built end to end by Ryan Mwakio with NestJS, Next.js and Flutter.",
  openGraph: { images: ["/projects/mova/web/home.webp"] },
};

export default function MovaPage() {
  return (
    <main>
      <MovaHero />

      <section aria-label="Intro film" className="mx-auto max-w-[1400px] px-4 sm:px-6">
        <MovaFilm />
        <p className="mt-3 flex flex-wrap justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-smoke">
          <span>Intro film · {FILM_SECONDS}s · real screens from the running apps</span>
          <span>🔊 Turn on sound · tap a bar to jump scenes</span>
        </p>
      </section>

      <Surfaces />

      <div className="mx-auto max-w-[1400px] px-4 pt-10 sm:px-6">
        <p className="font-mono text-[12px] uppercase tracking-[0.3em]" style={{ color: MOVA_CORAL }}>
          The journey
        </p>
        <h2 className="mt-4 max-w-4xl text-[clamp(2.4rem,6vw,5.4rem)] leading-[0.95]">
          <span className="display">One real purchase, </span>
          <span className="accent" style={{ color: MOVA_CORAL }}>
            start to door.
          </span>
        </h2>
        <p className="mt-5 max-w-xl text-[16px] text-ash">
          Scroll to walk through it. Every frame is a real screen from Mova: a guest finds
          New Year&apos;s Eve at Midnight Wonderland, pays with M-Pesa, gets a QR and is admitted at the Main Gate.
        </p>
        <p aria-hidden className="mt-10 animate-bounce font-mono text-[12px] text-smoke">
          ↓ scroll
        </p>
      </div>

      <Journey />

      <Stadium />

      <UnderTheHood />
      <ScreenWall />

      <section className="mx-auto max-w-[1400px] px-4 pb-24 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-6 border-t border-line pt-10">
          <p className="max-w-lg text-[15px] text-ash">
            Mova is in active development. A public link is on the way. Want a walkthrough of the code or a live demo?
          </p>
          <a
            href="mailto:ryanmwakio6@gmail.com?subject=Mova%20walkthrough"
            className="rounded-full px-6 py-3.5 text-[14px] font-semibold text-white"
            style={{ background: MOVA_CORAL }}
          >
            Ask for a demo ↗
          </a>
        </div>
        <Link href={`/projects/${projects[0].slug}`} className="group mt-16 block">
          <p className="font-mono text-[12px] uppercase tracking-[0.25em] text-ash">Next project</p>
          <p className="display mt-4 text-[clamp(2.5rem,7vw,6rem)] transition-colors group-hover:text-signal">
            {projects[0].title.split(" — ")[0]} →
          </p>
        </Link>
      </section>
    </main>
  );
}
