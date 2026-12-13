"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { MovaLogo } from "./Frames";
import { allMobile, mova, MOVA_CORAL, surfaces } from "@/lib/mova";

const E = [0.22, 1, 0.36, 1] as const;

export function MovaHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const o = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative overflow-hidden px-4 pb-16 pt-32 sm:px-6 sm:pt-40">
      <div
        aria-hidden
        className="absolute left-1/2 top-24 size-[70vw] max-w-[900px] -translate-x-1/2 rounded-full blur-3xl"
        style={{ background: `radial-gradient(circle, ${MOVA_CORAL}22, transparent 65%)` }}
      />
      <motion.div style={{ y, opacity: o }} className="relative mx-auto max-w-[1400px]">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap items-center gap-3 font-mono text-[12px] uppercase tracking-[0.3em]"
        >
          <span className="rounded-full px-3 py-1 text-white" style={{ background: MOVA_CORAL }}>
            ★ Flagship
          </span>
          <span className="text-ash">008 / Event ticketing platform</span>
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.92, filter: "blur(16px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.2, ease: E }}
          className="mt-10"
        >
          <h1 className="sr-only">Mova, an event ticketing platform by Ryan Mwakio</h1>
          <MovaLogo className="w-[min(78vw,720px)]" />
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.9, ease: E }}
          className="mt-10 max-w-3xl text-[clamp(1.6rem,3.6vw,3.2rem)] leading-[1.05]"
        >
          <span className="display">The night out, </span>
          <span className="accent" style={{ color: MOVA_CORAL }}>
            ticketed end to end.
          </span>
        </motion.p>
        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-12 grid max-w-4xl grid-cols-2 gap-6 border-t border-line pt-6 text-[13px] md:grid-cols-4"
        >
          {[
            ["Role", mova.role],
            ["Platforms", "Web · Android · iOS · API"],
            ["Status", "In development"],
            ["Live link", "Coming soon. Running locally."],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-smoke">{k}</dt>
              <dd className="mt-1.5 text-paper/85">{v}</dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>
    </section>
  );
}

export function Surfaces() {
  return (
    <section className="mx-auto max-w-[1400px] px-4 py-24 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="text-[clamp(2.4rem,6vw,5.4rem)] leading-[0.95]">
          <span className="display">One API, </span>
          <span className="accent" style={{ color: MOVA_CORAL }}>
            four surfaces
          </span>
        </h2>
        <p className="max-w-sm text-[15px] text-ash">{mova.oneLiner}</p>
      </div>
      <div className="mt-14 grid gap-5 md:grid-cols-2">
        {surfaces.map((s, i) => (
          <motion.article
            key={s.k}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: (i % 2) * 0.12, ease: E }}
            className="group relative overflow-hidden rounded-[24px] bg-coal p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[12px]" style={{ color: MOVA_CORAL }}>
                  {s.k} /
                </p>
                <h3 className="display mt-3 text-[clamp(1.8rem,3vw,2.6rem)]">{s.name}</h3>
              </div>
              <span className="grid size-10 place-items-center rounded-full bg-white/5 transition-transform duration-500 group-hover:rotate-45">
                ↗
              </span>
            </div>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ash">{s.copy}</p>
            <div className="relative mt-8 h-56 overflow-hidden rounded-xl ring-1 ring-white/5 sm:h-64">
              <Image
                src={s.img}
                alt={`${s.name} screen`}
                fill
                sizes="(min-width: 768px) 640px, 100vw"
                className={`object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.06] ${
                  s.img.includes("/mobile/") ? "object-[center_12%]" : "object-top"
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-coal via-transparent to-transparent" />
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "-60px" });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!seen) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 1400);
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, to]);
  return <span ref={ref}>{v}</span>;
}

export function UnderTheHood() {
  const box = "rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-[13px]";
  return (
    <section className="mx-auto max-w-[1400px] px-4 py-24 sm:px-6">
      <h2 className="text-[clamp(2.4rem,6vw,5.4rem)] leading-[0.95]">
        <span className="display">Under </span>
        <span className="accent" style={{ color: MOVA_CORAL }}>
          the hood
        </span>
      </h2>

      <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-[24px] bg-line md:grid-cols-4">
        {mova.stats.map((s) => (
          <div key={s.label} className="bg-coal p-7">
            <p className="display text-[clamp(3rem,6vw,5rem)]" style={{ color: MOVA_CORAL }}>
              <CountUp to={s.value} />
              {s.suffix}
            </p>
            <p className="mt-2 text-[14px] text-ash">{s.label}</p>
          </div>
        ))}
      </div>

      {/* architecture */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: E }}
        className="mt-6 rounded-[24px] bg-coal p-6 sm:p-10"
      >
        <p className="font-mono text-[12px] uppercase tracking-[0.25em] text-ash">Architecture</p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className={box}>
            <p className="font-semibold">mova-frontend</p>
            <p className="text-ash">Next.js 16 · React 19 · TanStack Query · Zod · Tailwind v4</p>
            <p className="mt-1 text-smoke">Storefront · organizer console · platform admin</p>
          </div>
          <div className={box}>
            <p className="font-semibold">mova-mobile</p>
            <p className="text-ash">Flutter · Riverpod · go_router · Dio · mobile_scanner</p>
            <p className="mt-1 text-smoke">Attendees + door staff · offline scan queue · 8 languages</p>
          </div>
          <div className={box}>
            <p className="font-semibold">mova-ai</p>
            <p className="text-ash">FastAPI · tool-calling LLM behind a provider port</p>
            <p className="mt-1 text-smoke">Drafts refund & dispute advice, never acts</p>
          </div>
        </div>
        <div aria-hidden className="relative my-4 h-10">
          {[16.6, 50, 83.3].map((x, i) => (
            <motion.span
              key={x}
              className="absolute top-0 h-full w-px"
              style={{ left: `${x}%`, background: `linear-gradient(${MOVA_CORAL}, transparent)` }}
              initial={{ scaleY: 0, originY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.15, duration: 0.6 }}
            />
          ))}
        </div>
        <div className="rounded-2xl p-[1px]" style={{ background: `linear-gradient(90deg, ${MOVA_CORAL}, #ffffff22, ${MOVA_CORAL})` }}>
          <div className="rounded-2xl bg-[#101010] px-5 py-5">
            <p className="text-[15px] font-semibold">
              mova-backend <span className="font-normal text-ash">· NestJS 11 modular monolith · REST + Socket.IO</span>
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["auth + MFA", "catalog", "inventory", "venue seat maps", "commerce", "payments", "ticketing", "check-in", "resale", "waitlist", "finance & payouts", "marketing", "affiliates", "notifications", "webhooks", "…"].map((m) => (
                <span key={m} className="rounded-full bg-white/[0.05] px-3 py-1 text-[12px] text-paper/75">
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-4">
          {[
            ["PostgreSQL", "Prisma · row-level security via a least-privileged app role"],
            ["Redis + BullMQ", "Queues, rate limits, idempotency, outbox workers"],
            ["Payments", "M-Pesa · card · Paystack behind one adapter port"],
            ["Realtime", "Socket.IO live attendance & check-in nudges"],
          ].map(([t, d]) => (
            <div key={t} className={box}>
              <p className="font-semibold">{t}</p>
              <p className="text-ash">{d}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export function ScreenWall() {
  const half = Math.ceil(allMobile.length / 2);
  const rows = [allMobile.slice(0, half), allMobile.slice(half)];
  return (
    <section aria-label="Every screen" className="overflow-hidden py-24">
      <h2 className="mx-auto max-w-[1400px] px-4 text-[clamp(2.4rem,6vw,5.4rem)] leading-[0.95] sm:px-6">
        <span className="display">Every </span>
        <span className="accent" style={{ color: MOVA_CORAL }}>
          screen
        </span>
      </h2>
      <div className="mt-12 space-y-5 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        {rows.map((row, r) => (
          <div key={r} className="flex w-max gap-5" style={{ animation: `marquee ${70 + r * 12}s linear infinite`, animationDirection: r ? "reverse" : "normal" }}>
            {[...row, ...row].map((src, i) => (
              <div key={`${src}-${i}`} className="relative h-[380px] w-[171px] shrink-0 overflow-hidden rounded-[1.6rem] ring-1 ring-white/10 sm:h-[460px] sm:w-[207px]">
                <Image src={src} alt="" fill sizes="207px" className="object-cover object-top" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
