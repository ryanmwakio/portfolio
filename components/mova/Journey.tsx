"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { BrowserFrame, PhoneFrame } from "./Frames";
import { chapters, MOVA_CORAL, type Chapter } from "@/lib/mova";

export default function Journey() {
  const [active, setActive] = useState(0);
  const [inJourney, setInJourney] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress: total } = useScroll({ target: sectionRef, offset: ["start center", "end center"] });
  useMotionValueEvent(total, "change", (v) => setInJourney(v > 0 && v < 1));

  return (
    <section ref={sectionRef} id="journey" aria-label="The ticketing journey" className="relative">
      {/* progress rail */}
      <nav
        aria-label="Journey chapters"
        className={`fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 transition-opacity duration-500 xl:flex ${
          inJourney ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {chapters.map((c, i) => (
          <a key={c.id} href={`#ch-${c.id}`} className="group flex items-center gap-3">
            <span
              className="block h-[2px] rounded-full transition-all duration-500"
              style={{ width: i === active ? 34 : 14, background: i === active ? MOVA_CORAL : "rgba(255,255,255,0.25)" }}
            />
            <span
              className={`font-mono text-[10px] uppercase tracking-[0.2em] transition-opacity duration-300 ${
                i === active ? "opacity-100" : "opacity-0 group-hover:opacity-60"
              }`}
            >
              {c.no} {c.title} {c.accent}
            </span>
          </a>
        ))}
      </nav>

      {chapters.map((c, i) => (
        <ChapterBlock key={c.id} c={c} index={i} onActive={() => setActive(i)} />
      ))}
    </section>
  );
}

function ChapterBlock({ c, index, onActive }: { c: Chapter; index: number; onActive: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const steps = Math.max(c.web.length, c.mobile.length, 1);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [wi, setWi] = useState(0);
  const [mi, setMi] = useState(0);
  const [p, setP] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setP(v);
    if (v > 0 && v < 1) onActive();
    const k = Math.min(steps - 1, Math.floor(v * steps * 0.999));
    setWi(Math.min(c.web.length - 1, Math.floor((k / steps) * c.web.length + 0.0001)));
    if (c.mobile.length) setMi(Math.min(c.mobile.length - 1, Math.floor((k / steps) * c.mobile.length + 0.0001)));
  });

  const numY = useTransform(scrollYProgress, [0, 1], ["10%", "-30%"]);
  const deviceY = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [60, 0, 0, -40]);
  const deviceO = useTransform(scrollYProgress, [0, 0.08, 0.92, 1], [0.2, 1, 1, 0.3]);
  const phoneRot = useTransform(scrollYProgress, [0, 1], [-7, 3]);

  const web = c.web[wi];
  const mob = c.mobile[mi];
  const step = Math.min(steps - 1, Math.floor(p * steps * 0.999));
  const isDoorFinale = c.id === "door" && wi === c.web.length - 2;

  return (
    <div id={`ch-${c.id}`} ref={ref} style={{ height: `${steps * 75 + 40}vh` }} className="relative">
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        {/* giant chapter number */}
        <motion.span
          aria-hidden
          style={{ y: numY }}
          className="display pointer-events-none absolute -left-4 top-[8%] select-none text-[38vw] leading-none text-white/[0.025] lg:text-[26vw]"
        >
          {c.no}
        </motion.span>

        <div className="relative mx-auto grid w-full max-w-[1400px] grid-cols-12 items-center gap-6 px-4 pt-16 sm:px-6 lg:gap-10 lg:pt-0">
          {/* copy */}
          <div className="col-span-12 lg:col-span-4 xl:pl-24">
            <p className="font-mono text-[12px] uppercase tracking-[0.3em]" style={{ color: MOVA_CORAL }}>
              Chapter {c.no} / {String(chapters.length).padStart(2, "0")}
            </p>
            <h3 className="mt-3 text-[clamp(2.4rem,5vw,4.6rem)] leading-[0.95]">
              <span className="display">{c.title} </span>
              <span className="accent" style={{ color: MOVA_CORAL }}>
                {c.accent}
              </span>
            </h3>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-paper/80 sm:text-[16px]">{c.copy}</p>
            <p className="mt-4 hidden font-mono text-[11px] leading-relaxed text-ash sm:block">{c.detail}</p>

            {/* step list */}
            <ol className="mt-6 hidden space-y-2 lg:block">
              {Array.from({ length: steps }).map((_, k) => {
                const label = (c.web.length >= c.mobile.length ? c.web[k] : c.mobile[k])?.caption;
                return (
                  <li key={k} className="flex items-center gap-3 text-[13px]">
                    <span className="relative block h-[2px] w-10 overflow-hidden rounded-full bg-white/10">
                      <motion.span
                        className="absolute inset-y-0 left-0 rounded-full"
                        style={{ background: MOVA_CORAL }}
                        animate={{ width: k < step ? "100%" : k === step ? "60%" : "0%" }}
                        transition={{ duration: 0.4 }}
                      />
                    </span>
                    <span className={`transition-colors duration-300 ${k === step ? "text-paper" : "text-smoke"}`}>{label}</span>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* devices */}
          <motion.div style={{ y: deviceY, opacity: deviceO }} className="relative col-span-12 lg:col-span-8">
            <div className={c.mobile.length ? "pr-[26%] sm:pr-[18%]" : ""}>
              <BrowserFrame src={web.src} alt={`Mova web: ${web.caption}`} priority={index === 0} />
            </div>
            {mob && (
              <motion.div style={{ rotate: phoneRot }} className="absolute -bottom-6 right-0 w-[36%] sm:w-[24%] lg:-bottom-10">
                <PhoneFrame src={mob.src} alt={`Mova app: ${mob.caption}`} />
              </motion.div>
            )}
            <AnimatePresence>
              {isDoorFinale && (
                <motion.div
                  key="admitted"
                  initial={{ scale: 2.2, opacity: 0, rotate: -20 }}
                  animate={{ scale: 1, opacity: 1, rotate: -9 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ type: "spring", stiffness: 260, damping: 15 }}
                  className="absolute right-[6%] top-[42%] rounded-xl border-4 border-[#2ecc71] bg-black/60 px-5 py-1.5 font-mono text-[clamp(1.4rem,3.4vw,3rem)] font-bold tracking-widest text-[#2ecc71] backdrop-blur"
                >
                  ADMITTED
                </motion.div>
              )}
            </AnimatePresence>
            {/* caption chip */}
            <AnimatePresence mode="wait">
              <motion.p
                key={web.caption + (mob?.caption ?? "")}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="mt-4 inline-flex max-w-[60%] items-center gap-2 rounded-2xl bg-white/[0.06] px-3 py-1.5 text-[12px] leading-snug text-paper/80 sm:max-w-none sm:rounded-full lg:mt-6"
              >
                <span className="size-1.5 shrink-0 rounded-full" style={{ background: MOVA_CORAL }} />
                {web.caption}
              </motion.p>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
