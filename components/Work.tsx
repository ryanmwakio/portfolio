"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects } from "@/data/projects";
import { film, MOVA_CORAL } from "@/lib/mova";

export default function Work() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="work" className="mx-auto max-w-[1400px] px-4 py-24 sm:px-6">
      <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
        <h2 className="display text-[clamp(3rem,8vw,7.5rem)]">
          Selected <span className="accent">work</span>
        </h2>
        <p className="max-w-xs text-[15px] text-ash">
          Products I&apos;ve designed, built and shipped across SaaS, travel, real estate,
          commerce and ticketing.
        </p>
      </div>

      <ul onMouseLeave={() => setActive(null)} className="relative">
        {/* flagship row */}
        <li onMouseEnter={() => setActive(-1)} className="relative border-t border-line">
          <Link href="/projects/mova" className="grid grid-cols-12 items-center gap-4 py-7 outline-none focus-visible:bg-white/5 sm:py-9" onFocus={() => setActive(-1)}>
            <span className="col-span-2 font-mono text-[13px] sm:col-span-1" style={{ color: MOVA_CORAL }}>
              008 / ★
            </span>
            <h3 className="col-span-10 text-[clamp(2rem,5vw,4.4rem)] leading-none sm:col-span-7">
              <span className={`transition-all duration-500 ${active === -1 ? "accent pr-1" : "display"}`} style={active === -1 ? { color: MOVA_CORAL } : undefined}>
                Mova
              </span>{" "}
              <span className="display text-smoke">flagship</span>
            </h3>
            <div className="col-span-12 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] sm:col-span-3 sm:justify-end" style={{ color: MOVA_CORAL }}>
              <span>NestJS</span>
              <span>Next.js</span>
              <span>Flutter</span>
              <span className="text-ash">Event ticketing</span>
            </div>
            <span className="col-span-1 hidden justify-end sm:flex">
              <span
                className={`grid size-11 place-items-center rounded-full transition-all duration-300 ${active === -1 ? "scale-100 text-white" : "scale-75 bg-panel text-ash"}`}
                style={active === -1 ? { background: MOVA_CORAL } : undefined}
              >
                →
              </span>
            </span>
          </Link>
          <AnimatePresence>
            {active === -1 && (
              <motion.div
                aria-hidden
                initial={{ opacity: 0, y: 20, rotate: -3 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.35 }}
                className="pointer-events-none absolute left-[52%] top-1/2 z-20 hidden -translate-y-1/2 lg:block"
              >
                <div className="relative h-[170px] w-[272px] overflow-hidden rounded-xl shadow-2xl ring-1 ring-white/10">
                  <Image src={film.web.hero} alt="" fill sizes="272px" className="object-cover object-top" />
                </div>
                <div className="absolute -right-10 top-6 h-[210px] w-[95px] overflow-hidden rounded-[1.1rem] shadow-2xl ring-2 ring-[#222]">
                  <Image src={film.mobile.youreIn} alt="" fill sizes="95px" className="object-cover object-top" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </li>
        {projects.map((p, i) => {
          const on = active === i;
          const [word, ...rest] = p.title.split(" — ")[0].split(" ");
          return (
            <li key={p.slug} onMouseEnter={() => setActive(i)} className="relative border-t border-line last:border-b">
              <Link
                href={`/projects/${p.slug}`}
                className="grid grid-cols-12 items-center gap-4 py-7 outline-none focus-visible:bg-white/5 sm:py-9"
                onFocus={() => setActive(i)}
              >
                <span className="col-span-2 font-mono text-[13px] text-signal sm:col-span-1">
                  {String(projects.length - i).padStart(3, "0")} /
                </span>
                <h3 className="col-span-10 text-[clamp(2rem,5vw,4.4rem)] leading-none sm:col-span-7">
                  <span className={`transition-all duration-500 ${on ? "accent pr-1" : "display"}`}>{word}</span>{" "}
                  <span className={`display transition-colors duration-500 ${on ? "text-paper" : "text-paper/90"}`}>
                    {rest.join(" ")}
                  </span>
                </h3>
                <div className="col-span-12 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-signal sm:col-span-3 sm:justify-end">
                  {p.tech.slice(0, 3).map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                  <span className="text-ash">{p.category}</span>
                </div>
                <span className="col-span-1 hidden justify-end sm:flex">
                  <span
                    className={`grid size-11 place-items-center rounded-full transition-all duration-300 ${
                      on ? "scale-100 bg-signal text-white" : "scale-75 bg-panel text-ash"
                    }`}
                  >
                    →
                  </span>
                </span>
              </Link>

              {/* hover preview: two stacked cards */}
              <AnimatePresence>
                {on && (
                  <motion.div
                    aria-hidden
                    initial={{ opacity: 0, y: 20, rotate: -3 }}
                    animate={{ opacity: 1, y: 0, rotate: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.35 }}
                    className="pointer-events-none absolute left-[52%] top-1/2 z-20 hidden -translate-y-1/2 lg:block"
                  >
                    <div className="relative h-[170px] w-[260px] overflow-hidden rounded-xl shadow-2xl ring-1 ring-white/10">
                      <Image src={p.image} alt="" fill sizes="260px" className="object-cover object-top" />
                    </div>
                    {p.images[1] && (
                      <div className="absolute left-6 top-24 -z-10 h-[150px] w-[230px] overflow-hidden rounded-xl opacity-50 ring-1 ring-white/10">
                        <Image src={p.images[1].src} alt="" fill sizes="230px" className="object-cover object-top" />
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
