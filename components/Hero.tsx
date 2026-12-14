"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "./Logo";
import { projects } from "@/data/projects";
import { profile, socials } from "@/lib/site";
import { film } from "@/lib/mova";

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export default function Hero() {
  const [tip, setTip] = useState(false);
  const items = [
    { slug: "mova", title: "Mova · ticketing", image: film.web.hero, href: "/projects/mova" },
    ...projects.map((p) => ({ slug: p.slug, title: p.title, image: p.image, href: `/projects/${p.slug}` })),
  ];
  const strip = [...items, ...items];

  return (
    <section id="top" className="relative overflow-hidden pt-20 sm:pt-6">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        {/* Top row: wordmark, secondary links, intro chip */}
        <div className="relative z-10 grid grid-cols-12 items-start gap-6 pt-6 sm:pt-16">
          <motion.div {...fade(0.05)} className="col-span-12 lg:col-span-9">
            <h1 className="sr-only">
              {profile.name}, {profile.role}
            </h1>
            <Logo size="xl" />
          </motion.div>
          <motion.div
            {...fade(0.2)}
            className="hidden"
          >
            <a href={socials[0].href} className="hover:text-paper">
              GitHub
            </a>
            <span className="mx-2 text-smoke">/</span>
            <a href={socials[1].href} className="hover:text-paper">
              LinkedIn
            </a>
          </motion.div>
          <motion.div
            {...fade(0.3)}
            className="relative z-30 col-span-12 flex items-start gap-3 lg:col-span-3 lg:mt-24"
          >
            <span
              aria-hidden
              className="grid size-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-neutral-300 to-neutral-600 text-[11px] font-bold text-ink"
            >
              RM
            </span>
            <p className="max-w-[16rem] text-[14px] font-medium leading-snug text-paper">
              {profile.title}. Shipping {profile.tagline}.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Chrome blob */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, delay: 0.2 }}
        className="pointer-events-none absolute -right-20 top-[300px] z-20 hidden h-[380px] w-[240px] md:block lg:right-[1%]"
      >
        <div className="morph chrome h-full w-full opacity-95 shadow-[0_40px_120px_rgba(229,25,31,0.25)]" />
        <div className="morph absolute inset-[18%] bg-ink/90 blur-[2px]" style={{ animationDelay: "-5s" }} />
      </motion.div>

      {/* Project strip with curved cut */}
      <motion.div {...fade(0.45)} className="relative mt-10 sm:mt-14">
        <div className="relative overflow-hidden">
          <div className="marquee flex w-max gap-3">
            {strip.map((p, i) => (
              <Link
                key={`${p.slug}-${i}`}
                href={p.href}
                className="group relative h-[150px] w-[230px] shrink-0 overflow-hidden rounded-lg bg-panel sm:h-[190px] sm:w-[290px]"
                tabIndex={i >= items.length ? -1 : 0}
                aria-hidden={i >= items.length}
              >
                <Image
                  src={p.image}
                  alt={`${p.title} screenshot`}
                  fill
                  sizes="290px"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute bottom-2 left-2 rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-medium opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                  {p.title}
                </span>
              </Link>
            ))}
          </div>
          {/* curved mask on the lower left, like a poured shape */}
          <svg
            aria-hidden
            viewBox="0 0 400 200"
            preserveAspectRatio="none"
            className="pointer-events-none absolute bottom-0 left-0 h-[70%] w-[40%] text-ink"
          >
            <path d="M0 200 L0 120 C 60 200, 140 140, 400 200 Z" fill="currentColor" />
          </svg>
        </div>
      </motion.div>

      {/* Statement */}
      <div className="mx-auto max-w-[1400px] px-4 pb-8 pt-14 sm:px-6 sm:pb-10 sm:pt-20">
        <motion.h2
          {...fade(0.6)}
          className="display max-w-[15ch] text-[clamp(2.6rem,6.6vw,6.2rem)] text-paper"
        >
          Software{" "}
          <span
            className="relative inline-block"
            onMouseEnter={() => setTip(true)}
            onMouseLeave={() => setTip(false)}
            onFocus={() => setTip(true)}
            onBlur={() => setTip(false)}
            tabIndex={0}
          >
            <span className="accent underline decoration-signal/50 decoration-1 underline-offset-[0.12em]">
              engineered
            </span>
            <AnimatePresence>
              {tip && (
                <motion.span
                  role="tooltip"
                  initial={{ opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6 }}
                  className="absolute -top-4 left-1/2 z-30 w-64 -translate-x-1/2 -translate-y-full rounded-xl bg-signal px-4 py-3 text-left font-sans text-[13px] font-medium not-italic leading-snug tracking-normal text-white shadow-xl"
                >
                  Frontend, backend, mobile and DevOps. One developer who owns the whole
                  stack and the outcome.
                </motion.span>
              )}
            </AnimatePresence>
          </span>{" "}
          <span className="text-smoke">— from</span>{" "}
          <span className="border-b border-dashed border-ash/60">a first commit,</span>{" "}
          <span className="text-smoke">to a production launch.</span>
        </motion.h2>
      </div>
    </section>
  );
}
