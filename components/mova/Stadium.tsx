"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { BrowserFrame, PhoneFrame } from "./Frames";
import { MOVA_CORAL, stadium } from "@/lib/mova";

const PITCH = "#1f9d55";
const E = [0.22, 1, 0.36, 1] as const;

export default function Stadium() {
  const ref = useRef<HTMLDivElement>(null);
  const steps = stadium.steps;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [i, setI] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setI(Math.min(steps.length - 1, Math.max(0, Math.floor(v * steps.length * 0.999)))));

  const glow = useTransform(scrollYProgress, [0, 0.5, 1], [0.35, 0.7, 0.45]);
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);
  const s = steps[i];

  return (
    <section id="stadium" aria-label="3D stadium seat selection" className="relative">
      {/* intro */}
      <div className="mx-auto max-w-[1400px] px-4 pt-24 sm:px-6">
        <p className="font-mono text-[12px] uppercase tracking-[0.3em]" style={{ color: PITCH }}>
          Stadium mode · 3D
        </p>
        <h2 className="mt-4 max-w-5xl text-[clamp(2.4rem,6.4vw,6rem)] leading-[0.92]">
          <span className="display">Pick your exact seat. </span>
          <span className="accent" style={{ color: MOVA_CORAL }}>
            In 3D.
          </span>
        </h2>
        <p className="mt-5 max-w-xl text-[16px] text-ash">
          For stadium events, Mova swaps the ticket list for a live 3D bowl. Fly around it, let it find the best open
          seat, then sit in that seat before you buy. On the web and inside the Flutter app.
        </p>
      </div>

      {/* sticky camera sequence */}
      <div ref={ref} style={{ height: `${steps.length * 80 + 30}vh` }} className="relative mt-10">
        <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
          {/* floodlight / pitch glow */}
          <motion.div
            aria-hidden
            style={{ opacity: glow }}
            className="pointer-events-none absolute inset-0"
          >
            <div className="absolute left-1/2 top-1/2 h-[70vh] w-[90vw] -translate-x-1/2 -translate-y-1/2 rounded-[50%] blur-3xl" style={{ background: `radial-gradient(ellipse, ${PITCH}40, transparent 65%)` }} />
            <div className="absolute -left-20 -top-20 size-[40vw] rounded-full blur-3xl" style={{ background: "radial-gradient(circle, #ffffff14, transparent 60%)" }} />
            <div className="absolute -right-20 -top-20 size-[40vw] rounded-full blur-3xl" style={{ background: "radial-gradient(circle, #ffffff14, transparent 60%)" }} />
          </motion.div>

          <motion.span
            aria-hidden
            style={{ y: titleY }}
            className="display pointer-events-none absolute right-[-2vw] top-[6%] select-none text-[22vw] leading-none text-white/[0.03]"
          >
            3D
          </motion.span>

          <div className="relative mx-auto grid w-full max-w-[1400px] grid-cols-12 items-center gap-6 px-4 pt-16 sm:px-6 lg:gap-10 lg:pt-0">
            {/* camera readout */}
            <div className="col-span-12 lg:col-span-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={s.cam}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45, ease: E }}
                >
                  <p className="flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.3em]" style={{ color: PITCH }}>
                    <motion.span
                      className="size-2 rounded-full"
                      style={{ background: "#ff3b3b" }}
                      animate={{ opacity: [1, 0.2, 1] }}
                      transition={{ duration: 1.2, repeat: Infinity }}
                    />
                    REC · {s.cam} / 0{steps.length}
                  </p>
                  <h3 className="display mt-3 text-[clamp(2rem,4vw,3.6rem)]">{s.title}</h3>
                  <p className="mt-3 max-w-md text-[15px] leading-relaxed text-paper/80 sm:text-[16px]">{s.copy}</p>
                </motion.div>
              </AnimatePresence>
              <div className="mt-6 hidden gap-1.5 lg:flex">
                {steps.map((x, k) => (
                  <span key={x.cam} className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
                    <motion.span
                      className="block h-full rounded-full"
                      style={{ background: k <= i ? PITCH : "transparent" }}
                      animate={{ width: k <= i ? "100%" : "0%" }}
                      transition={{ duration: 0.4 }}
                    />
                  </span>
                ))}
              </div>
            </div>

            {/* devices */}
            <div className="relative col-span-12 lg:col-span-8">
              <div className="relative pr-[26%] sm:pr-[18%]">
                <BrowserFrame src={s.web} alt={`Mova 3D stadium on the web: ${s.title}`} />
                {/* camera-cut scanline */}
                <AnimatePresence>
                  <motion.span
                    key={`scan-${i}`}
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 top-8 h-[2px]"
                    style={{ background: `linear-gradient(90deg, transparent, ${PITCH}, transparent)`, boxShadow: `0 0 18px ${PITCH}` }}
                    initial={{ y: 0, opacity: 1 }}
                    animate={{ y: "52vh", opacity: 0 }}
                    transition={{ duration: 0.9, ease: "easeIn" }}
                  />
                </AnimatePresence>
                {/* viewfinder corners */}
                <span aria-hidden className="pointer-events-none absolute left-3 top-10 size-5 border-l-2 border-t-2 border-white/40" />
                <span aria-hidden className="pointer-events-none absolute right-[calc(26%+12px)] top-10 size-5 border-r-2 border-t-2 border-white/40 sm:right-[calc(18%+12px)]" />
                <span aria-hidden className="pointer-events-none absolute bottom-3 left-3 size-5 border-b-2 border-l-2 border-white/40" />
              </div>
              <div className="absolute -bottom-8 right-0 w-[36%] rotate-[4deg] sm:w-[24%] lg:-bottom-12">
                <PhoneFrame src={s.mobile} alt={`Mova app 3D stadium: ${s.title}`} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* after the seat: checkout, pay, ticket + how it's built */}
      <div className="mx-auto max-w-[1400px] px-4 pb-10 pt-16 sm:px-6">
        <div className="grid gap-5 md:grid-cols-3">
          {stadium.after.map((f, k) => (
            <motion.figure
              key={f.src}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: k * 0.1, ease: E }}
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl ring-1 ring-white/10">
                <Image src={f.src} alt={f.caption} fill sizes="(min-width: 768px) 460px, 100vw" className="object-cover object-top" />
              </div>
              <figcaption className="mt-2 text-[13px] text-ash">{f.caption}</figcaption>
            </motion.figure>
          ))}
        </div>

        <div className="mt-8 grid gap-px overflow-hidden rounded-[20px] bg-line sm:grid-cols-2 lg:grid-cols-4">
          {stadium.features.map(([t, d]) => (
            <div key={t} className="bg-coal p-6">
              <p className="text-[15px] font-semibold">{t}</p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-ash">{d}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-[11px] text-smoke">{stadium.credit}</p>
      </div>
    </section>
  );
}
