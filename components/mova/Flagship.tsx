"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import MovaFilm from "./MovaFilm";
import { MovaLogo } from "./Frames";
import { mova, MOVA_CORAL } from "@/lib/mova";

export default function Flagship() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const filmScale = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [0.92, 1, 1, 0.96]);

  return (
    <section id="flagship" ref={ref} className="relative mx-auto max-w-[1400px] px-4 py-20 sm:px-6">
      <div className="relative overflow-hidden rounded-[28px] bg-[#0a0a0a] px-5 pb-10 pt-8 ring-1 ring-white/5 sm:px-10 sm:pb-14 sm:pt-10">
        <div
          aria-hidden
          className="absolute -right-40 -top-40 size-[640px] rounded-full blur-3xl"
          style={{ background: `radial-gradient(circle, ${MOVA_CORAL}26, transparent 65%)` }}
        />

        <div className="relative flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="flex flex-wrap items-center gap-3 font-mono text-[12px] uppercase tracking-[0.3em]">
              <span className="rounded-full px-3 py-1 text-white" style={{ background: MOVA_CORAL }}>
                ★ Flagship
              </span>
              <span className="text-ash">Event ticketing platform</span>
            </p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8"
            >
              <h2 className="sr-only">Mova</h2>
              <MovaLogo className="w-[min(70vw,460px)]" />
            </motion.div>
            <p className="mt-6 max-w-xl text-[clamp(1.25rem,2.2vw,1.9rem)] leading-tight">
              <span className="display">The night out, </span>
              <span className="accent" style={{ color: MOVA_CORAL }}>
                ticketed end to end.
              </span>
            </p>
          </div>
          <div className="max-w-sm">
            <p className="text-[15px] leading-relaxed text-ash">{mova.oneLiner}</p>
            <Link href="/projects/mova" className="group mt-6 inline-flex items-center gap-1">
              <span className="rounded-full px-6 py-3.5 text-[14px] font-semibold text-white" style={{ background: MOVA_CORAL }}>
                Take the journey
              </span>
              <span
                className="grid size-[46px] place-items-center rounded-full text-white transition-transform duration-300 group-hover:rotate-45"
                style={{ background: MOVA_CORAL }}
              >
                ↗
              </span>
            </Link>
          </div>
        </div>

        <motion.div style={{ scale: filmScale }} className="relative mt-10">
          <MovaFilm />
        </motion.div>

        <div className="relative mt-6 flex flex-wrap gap-2">
          {mova.platforms.map((p) => (
            <span key={p} className="rounded-full bg-white/[0.05] px-3.5 py-1.5 text-[12px] text-paper/75">
              {p}
            </span>
          ))}
          <span className="rounded-full border border-dashed border-white/15 px-3.5 py-1.5 text-[12px] text-smoke">
            {mova.status}
          </span>
        </div>
      </div>
    </section>
  );
}
