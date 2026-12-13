"use client";

import { motion } from "framer-motion";
import { AiToggle, HelloWindow, PixelKey } from "./Illustrations";
import { capabilities, definitions, profile } from "@/lib/site";

const tiles = { pixel: PixelKey, toggle: AiToggle, window: HelloWindow };

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-[1400px] px-4 py-20 sm:px-6">
      <div className="rounded-[28px] bg-coal p-5 sm:p-10">
        {/* Identity row */}
        <div className="flex flex-wrap items-start justify-between gap-8">
          <div className="flex items-center gap-4">
            <span
              aria-hidden
              className="grid size-14 place-items-center rounded-xl bg-gradient-to-br from-neutral-200 to-neutral-500 text-lg font-bold text-ink grayscale"
            >
              RM
            </span>
            <div className="leading-tight">
              <p className="text-[17px] font-semibold">{profile.name}</p>
              <p className="text-[15px] text-ash">
                software developer, systems builder,
                <br />
                calm problem solver
              </p>
            </div>
          </div>
          <TerminalDevice />
        </div>

        {/* Capability tiles */}
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {capabilities.map((c, i) => {
            const Tile = tiles[c.kind];
            return (
              <motion.article
                key={c.kind}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
              >
                <div className="aspect-square overflow-hidden rounded-2xl bg-panel">
                  <Tile />
                </div>
                <p className="mt-4 max-w-[19rem] text-[17px] font-medium leading-snug">{c.text}</p>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Curated definitions: dictionary entry */}
      <div className="mt-24 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-[12px] uppercase tracking-[0.25em] text-signal">Definition</p>
          <h2 className="display mt-4 text-[clamp(2.6rem,5vw,4.6rem)]">
            Ryan Mwakio
          </h2>
          <p className="mt-3 font-serif text-2xl italic text-ash">
            /ˈraɪ.ən mwɑːˈkiː.oʊ/ <span className="not-italic text-smoke">· noun</span>
          </p>
          <p className="mt-6 max-w-md text-[17px] leading-relaxed text-paper/85">{profile.definition}</p>
        </div>
        <ol className="lg:col-span-7">
          {definitions.map((d, i) => (
            <motion.li
              key={d.term}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group grid grid-cols-[3rem_1fr] gap-4 border-t border-line py-6 last:border-b"
            >
              <span className="font-mono text-[13px] text-smoke">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="display text-3xl transition-colors group-hover:text-signal sm:text-4xl">
                  {d.term}
                </h3>
                <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-ash">{d.def}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Small silver/red pocket terminal, the playful 3D object in the identity row. */
function TerminalDevice() {
  return (
    <motion.div
      aria-hidden
      initial={{ rotate: 8, y: 20, opacity: 0 }}
      whileInView={{ rotate: -10, y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 70, damping: 12 }}
      className="hidden w-36 rounded-[22px] bg-gradient-to-br from-[#f1f1f1] via-[#c9c9c9] to-[#8a8a8a] p-3 shadow-[18px_26px_50px_rgba(0,0,0,0.55),inset_0_2px_0_white] sm:block"
      style={{ borderRight: "10px solid #b10f14" }}
    >
      <div className="grid aspect-[5/4] place-items-center rounded-xl bg-[#111] font-mono text-xl font-bold text-white shadow-[inset_0_3px_8px_black]">
        <span>
          {"{"}
          <span className="text-signal">;</span>
          {"}"}
        </span>
      </div>
      <div className="mt-4 flex items-center justify-between px-1">
        <div className="relative size-10">
          <span className="absolute left-1/2 top-0 h-full w-3 -translate-x-1/2 rounded-sm bg-signal" />
          <span className="absolute left-0 top-1/2 h-3 w-full -translate-y-1/2 rounded-sm bg-signal" />
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {[0, 1, 2, 3].map((k) => (
            <span key={k} className="size-4 rounded-full bg-signal shadow-[inset_0_-2px_0_rgba(0,0,0,0.35)]" />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
