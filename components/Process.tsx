"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { process, profile, services } from "@/lib/site";

const WORDS = ["Idea", "Architecture", "Launch"];

export default function Process() {
  const [i, setI] = useState(1);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % WORDS.length), 2600);
    return () => clearInterval(t);
  }, []);
  const step = process[i];

  return (
    <section id="services" className="relative mx-auto max-w-[1400px] px-4 py-24 sm:px-6">
      <div className="relative overflow-hidden rounded-[28px] bg-coal px-5 pb-16 pt-28 sm:px-10 sm:pt-32">
        <div aria-hidden className="dot-field dot-field-fade absolute inset-0" />

        {/* Red process card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step.step}
            initial={{ y: -40, opacity: 0, rotate: -4 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            exit={{ y: -30, opacity: 0 }}
            transition={{ type: "spring", stiffness: 120, damping: 16 }}
            className="absolute left-5 top-5 z-10 w-52 rounded-2xl bg-signal p-4 text-white shadow-2xl sm:left-10 sm:w-60"
          >
            <p className="font-mono text-[11px] opacity-80">{step.step} / {step.title}</p>
            <p className="mt-1 text-[15px] font-semibold leading-snug">{step.copy}</p>
            <ul className="mt-6 text-[11px] font-medium uppercase tracking-wide">
              {step.items.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>

        <h2 className="relative text-center text-[clamp(3rem,9vw,8rem)] leading-[0.95]">
          {WORDS.map((w, k) => (
            <span key={w} className="block">
              <span className={`transition-all duration-700 ${k === i ? "accent" : "display"}`}>{w}</span>
              {k === 1 && <span className="accent">*</span>}
            </span>
          ))}
        </h2>

        <div className="relative mx-auto mt-14 flex max-w-xl items-center justify-center gap-4 text-center">
          <span className="font-serif text-6xl font-light text-paper/80">(</span>
          <p className="text-[15px] leading-snug text-paper/90">
            I take an idea from concept to launch with no extra steps. Clear architecture,
            honest timelines, production-grade code.
          </p>
          <span className="font-serif text-6xl font-light text-paper/80">)</span>
        </div>

        <div className="relative mt-10 flex justify-center">
          <CTA href={`mailto:${profile.email}?subject=Project%20enquiry`} label="Start a project" />
        </div>
      </div>

      {/* Services */}
      <div className="mt-6 grid gap-px overflow-hidden rounded-[28px] bg-line sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, k) => (
          <motion.div
            key={s.name}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: k * 0.08 }}
            className="group bg-coal p-7 transition-colors hover:bg-panel"
          >
            <p className="font-mono text-[12px] text-signal">S/{String(k + 1).padStart(2, "0")}</p>
            <h3 className="display mt-10 text-[28px]">{s.name}</h3>
            <p className="mt-3 text-[14px] leading-relaxed text-ash">{s.detail}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function CTA({ href, label }: { href: string; label: string }) {
  return (
    <a href={href} className="group inline-flex items-center gap-1">
      <span className="rounded-full bg-signal px-6 py-3.5 text-[14px] font-semibold text-white transition-colors group-hover:bg-signal-dark">
        {label}
      </span>
      <span className="grid size-[46px] place-items-center rounded-full bg-signal text-white transition-transform duration-300 group-hover:rotate-45 group-hover:bg-signal-dark">
        ↗
      </span>
    </a>
  );
}
