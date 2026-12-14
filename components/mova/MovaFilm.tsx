"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MovaLogo } from "./Frames";
import { film, mova, MOVA_CORAL } from "@/lib/mova";
import { cues, setMuted, unlockAudio } from "@/lib/sfx";

const E = [0.22, 1, 0.36, 1] as const;

type Scene = { id: string; ms: number; label: string; render: () => React.ReactNode };

/* ---------- tiny building blocks (sized in container-query units so the film scales like a video) ---------- */

function Phone({ src, className = "", delay = 0, from = 60, rotate = 0 }: { src: string; className?: string; delay?: number; from?: number; rotate?: number }) {
  return (
    <motion.div
      initial={{ y: `${from}%`, opacity: 0, rotate: rotate * 2 }}
      animate={{ y: 0, opacity: 1, rotate }}
      transition={{ duration: 1.1, delay, ease: E }}
      className={`absolute rounded-[2.2cqw] bg-gradient-to-b from-[#3a3a3a] to-[#141414] p-[0.45cqw] shadow-[0_3cqw_6cqw_rgba(0,0,0,0.8)] ${className}`}
    >
      <div className="relative aspect-[720/1603] overflow-hidden rounded-[1.8cqw] bg-black">
        <Image src={src} alt="" fill sizes="300px" className="object-cover object-top" />
      </div>
    </motion.div>
  );
}

function Browser({ src, className = "", delay = 0, kenburns = true }: { src: string; className?: string; delay?: number; kenburns?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: "8%", scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1, delay, ease: E }}
      className={`absolute overflow-hidden rounded-[0.9cqw] bg-[#151515] shadow-[0_3cqw_8cqw_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,255,255,0.08)] ${className}`}
    >
      <div className="flex gap-[0.4cqw] bg-[#1c1c1c] px-[0.8cqw] py-[0.55cqw]">
        {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
          <span key={c} className="size-[0.6cqw] rounded-full" style={{ background: c }} />
        ))}
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1 }}
          animate={kenburns ? { scale: 1.12, x: "-2%", y: "-2%" } : undefined}
          transition={{ duration: 7, ease: "linear" }}
        >
          <Image src={src} alt="" fill sizes="900px" className="object-cover object-top" />
        </motion.div>
      </div>
    </motion.div>
  );
}

function Words({ children, className = "", delay = 0 }: { children: string; className?: string; delay?: number }) {
  return (
    <span className={`inline-flex flex-wrap gap-x-[0.25em] ${className}`}>
      {children.split(" ").map((w, i) => (
        <span key={i} className="overflow-hidden pb-[0.08em]">
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, delay: delay + i * 0.08, ease: E }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

function Counter({ to, prefix = "", suffix = "", delay = 0, dur = 1.4 }: { to: number; prefix?: string; suffix?: string; delay?: number; dur?: number }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let raf = 0;
    const t0 = performance.now() + delay * 1000;
    const tick = (t: number) => {
      const p = Math.min(1, Math.max(0, (t - t0) / (dur * 1000)));
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, delay, dur]);
  return (
    <span>
      {prefix}
      {v.toLocaleString()}
      {suffix}
    </span>
  );
}

const Kicker = ({ children }: { children: React.ReactNode }) => (
  <motion.p
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.6, ease: E }}
    className="font-mono text-[1.05cqw] uppercase tracking-[0.3em]"
    style={{ color: MOVA_CORAL }}
  >
    {children}
  </motion.p>
);

/* ---------- the scenes ---------- */

const scenes: Scene[] = [
  {
    id: "logo",
    ms: 3600,
    label: "Mova",
    render: () => (
      <div className="absolute inset-0 grid place-items-center">
        <motion.div
          aria-hidden
          className="absolute size-[60cqw] rounded-full"
          style={{ background: `radial-gradient(circle, ${MOVA_CORAL}33, transparent 60%)` }}
          initial={{ scale: 0.3, opacity: 0 }}
          animate={{ scale: 1.1, opacity: 1 }}
          transition={{ duration: 2.4, ease: E }}
        />
        <div className="relative text-center">
          <motion.div initial={{ opacity: 0, scale: 0.7, filter: "blur(20px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} transition={{ duration: 1.2, ease: E }}>
            <MovaLogo className="mx-auto w-[34cqw]" />
          </motion.div>
          <p className="mt-[2.2cqw] text-[2.2cqw] font-medium tracking-tight text-white/80">
            <Words delay={0.7}>{mova.tagline}</Words>
          </p>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }} className="mt-[1.2cqw] font-mono text-[0.95cqw] uppercase tracking-[0.35em] text-white/40">
            Designed &amp; built by Ryan Mwakio
          </motion.p>
        </div>
      </div>
    ),
  },
  {
    id: "tapin",
    ms: 4200,
    label: "Discover",
    render: () => (
      <div className="absolute inset-0">
        <div className="absolute left-[6cqw] top-[12cqw] z-10 w-[36cqw]">
          <Kicker>01 / Discover</Kicker>
          <h3 className="display mt-[1.2cqw] text-[6.4cqw] text-white">
            <Words>Tap in.</Words>
            <br />
            <Words delay={0.25}>Show up.</Words>
          </h3>
          <p className="mt-[0.6cqw] text-[6.4cqw] leading-[0.95]">
            <span className="accent" style={{ color: MOVA_CORAL }}>
              <Words delay={0.5}>Never miss out.</Words>
            </span>
          </p>
        </div>
        <Browser src={film.web.hero} className="right-[-6cqw] top-[9cqw] w-[58cqw]" delay={0.2} />
        <Phone src={film.mobile.discover} className="bottom-[-9cqw] right-[30cqw] w-[15cqw]" delay={0.6} rotate={-6} />
      </div>
    ),
  },
  {
    id: "feed",
    ms: 3800,
    label: "Browse",
    render: () => (
      <div className="absolute inset-0">
        <div className="absolute inset-x-0 top-[5cqw] z-10 text-center">
          <Kicker>A city at 8pm, in your pocket</Kicker>
        </div>
        {[film.mobile.cities, film.mobile.discover, film.mobile.trending].map((src, i) => (
          <Phone
            key={src}
            src={src}
            className="top-[11cqw] w-[17cqw]"
            delay={i * 0.18}
            rotate={(i - 1) * 7}
            from={80}
          />
        )).map((el, i) => (
          <div key={i} className="absolute inset-0" style={{ transform: `translateX(${(i - 1) * 19 + 41.5}cqw)` }}>
            {el}
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "pick",
    ms: 4200,
    label: "Pick",
    render: () => (
      <div className="absolute inset-0">
        <Browser src={film.web.event} className="left-[-4cqw] top-[8cqw] w-[60cqw]" />
        <Phone src={film.mobile.tickets} className="left-[44cqw] top-[6cqw] w-[17cqw]" delay={0.4} rotate={4} />
        <div className="absolute right-[5cqw] top-[13cqw] w-[28cqw]">
          <Kicker>02 / Pick your night</Kicker>
          <h3 className="display mt-[1cqw] text-[4.6cqw] text-white">
            <Words delay={0.2}>2 × Regular</Words>
          </h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, ease: E }}
            className="mt-[1cqw] font-mono text-[4cqw] font-semibold"
            style={{ color: MOVA_CORAL }}
          >
            <Counter to={18000} prefix="KES " delay={0.8} />
          </motion.p>
          <p className="mt-[1cqw] text-[1.3cqw] text-white/60">Held for you while you check out.</p>
        </div>
      </div>
    ),
  },
  {
    id: "seat",
    ms: 4600,
    label: "3D seats",
    render: () => (
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.35, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: E }}
        >
          <Image src={film.web.bowl} alt="" fill sizes="1200px" className="object-cover object-[30%_40%] opacity-45" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070707] via-[#070707]/70 to-transparent" />
        </motion.div>
        <div className="absolute left-[6cqw] top-[11cqw] w-[38cqw]">
          <Kicker>Stadium mode</Kicker>
          <h3 className="display mt-[1.2cqw] text-[4.8cqw] text-white">
            <Words>Pick your exact seat.</Words>
          </h3>
          <p className="mt-[0.4cqw] text-[4.8cqw] leading-[0.95]">
            <span className="accent" style={{ color: MOVA_CORAL }}>
              <Words delay={0.35}>In 3D.</Words>
            </span>
          </p>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }} className="mt-[2cqw] font-mono text-[1.15cqw] uppercase tracking-[0.2em] text-white/60">
            Section 201 · Row 3 · Seat 15
          </motion.p>
        </div>
        <Browser src={film.web.seatView} className="right-[14cqw] top-[20cqw] w-[38cqw]" delay={0.9} />
        <Phone src={film.mobile.bestSeat} className="right-[4cqw] top-[8cqw] w-[15cqw]" delay={0.5} rotate={5} />
      </div>
    ),
  },
  {
    id: "pay",
    ms: 4600,
    label: "Pay",
    render: () => (
      <div className="absolute inset-0">
        <div className="absolute left-[6cqw] top-[12cqw] w-[40cqw]">
          <Kicker>03 / Pay your way</Kicker>
          <h3 className="display mt-[1.2cqw] text-[5.4cqw] text-white">
            <Words>M-Pesa. Card.</Words>
          </h3>
          <h3 className="mt-[0.4cqw] text-[5.4cqw] leading-[0.95]">
            <span className="accent" style={{ color: MOVA_CORAL }}>
              <Words delay={0.35}>Server-confirmed.</Words>
            </span>
          </h3>
          <motion.div
            className="mt-[3cqw] flex items-center gap-[1cqw] text-[1.4cqw] text-white/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            <motion.span
              className="grid size-[2.6cqw] place-items-center rounded-full"
              style={{ background: MOVA_CORAL }}
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.25, 1] }}
              transition={{ delay: 2.6, duration: 0.6 }}
            >
              ✓
            </motion.span>
            Waiting for the provider… <span className="font-semibold text-white">paid.</span>
          </motion.div>
        </div>
        <Phone src={film.mobile.pay} className="right-[25cqw] top-[5cqw] w-[17cqw]" rotate={-4} />
        <motion.div className="absolute right-[5cqw] top-[9cqw] w-[17cqw]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}>
          <Phone src={film.mobile.waiting} className="relative w-full" delay={1.4} rotate={5} />
        </motion.div>
      </div>
    ),
  },
  {
    id: "in",
    ms: 4200,
    label: "You're in",
    render: () => (
      <div className="absolute inset-0">
        {Array.from({ length: 18 }).map((_, i) => (
          <motion.span
            key={i}
            aria-hidden
            className="absolute left-1/2 top-1/2 size-[1cqw] rounded-full"
            style={{ background: i % 3 ? MOVA_CORAL : "#f4f1ea" }}
            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            animate={{ x: `${Math.cos((i / 18) * Math.PI * 2) * 38}cqw`, y: `${Math.sin((i / 18) * Math.PI * 2) * 22}cqw`, opacity: 0, scale: 0.3 }}
            transition={{ duration: 1.6, delay: 0.3, ease: E }}
          />
        ))}
        <div className="absolute inset-x-0 top-[6cqw] text-center">
          <h3 className="display text-[9cqw] text-white">
            <Words>You&apos;re</Words>{" "}
            <span className="accent" style={{ color: MOVA_CORAL }}>
              <Words delay={0.2}>in.</Words>
            </span>
          </h3>
        </div>
        <Phone src={film.mobile.youreIn} className="left-[22cqw] top-[20cqw] w-[17cqw]" delay={0.5} rotate={-5} />
        <Browser src={film.web.qr} className="right-[14cqw] top-[22cqw] w-[44cqw]" delay={0.8} />
      </div>
    ),
  },
  {
    id: "door",
    ms: 4800,
    label: "At the door",
    render: () => (
      <div className="absolute inset-0">
        <Browser src={film.web.admitted} className="left-[5cqw] top-[7cqw] w-[56cqw]" kenburns={false} />
        <motion.div
          initial={{ scale: 2.4, opacity: 0, rotate: -18 }}
          animate={{ scale: 1, opacity: 1, rotate: -10 }}
          transition={{ delay: 0.9, type: "spring", stiffness: 260, damping: 16 }}
          className="absolute left-[34cqw] top-[33cqw] rounded-[0.8cqw] border-[0.35cqw] border-[#2ecc71] px-[1.6cqw] py-[0.4cqw] font-mono text-[3.4cqw] font-bold tracking-widest text-[#2ecc71]"
        >
          ADMITTED
        </motion.div>
        <div className="absolute right-[5cqw] top-[11cqw] w-[30cqw]">
          <Kicker>04 / Walk right in</Kicker>
          <p className="display mt-[1.2cqw] text-[3.4cqw] text-white">Live attendance</p>
          <p className="mt-[0.6cqw] font-mono text-[9cqw] font-semibold leading-none" style={{ color: MOVA_CORAL }}>
            <Counter to={67} suffix="%" delay={1.3} dur={1.6} />
          </p>
          <p className="mt-[1cqw] text-[1.3cqw] text-white/60">Scans stream to the organizer over WebSockets, and still work offline.</p>
        </div>
      </div>
    ),
  },
  {
    id: "stack",
    ms: 5200,
    label: "Built end to end",
    render: () => (
      <div className="absolute inset-0 grid place-items-center">
        <div className="relative w-[78cqw] text-center">
          <p className="display text-[4.6cqw] text-white">
            <Words>One API. Three surfaces.</Words>
          </p>
          <p className="mt-[0.4cqw] text-[4.6cqw] leading-none">
            <span className="accent" style={{ color: MOVA_CORAL }}>
              <Words delay={0.3}>Built end to end.</Words>
            </span>
          </p>
          <div className="mt-[3cqw] flex flex-wrap justify-center gap-[0.8cqw]">
            {mova.stack.map((s, i) => (
              <motion.span
                key={s}
                initial={{ opacity: 0, y: 30, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.6 + i * 0.06, ease: E }}
                className="rounded-full border border-white/12 bg-white/[0.04] px-[1.3cqw] py-[0.55cqw] text-[1.25cqw] text-white/85"
              >
                {s}
              </motion.span>
            ))}
          </div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} className="mt-[3.4cqw] flex items-center justify-center gap-[1.2cqw]">
            <MovaLogo className="w-[10cqw]" />
            <span className="text-[1.2cqw] text-white/45">× ryanmwakio.vercel.app</span>
          </motion.div>
        </div>
      </div>
    ),
  },
];

export const FILM_SECONDS = Math.round(scenes.reduce((a, s) => a + s.ms, 0) / 1000);

export default function MovaFilm({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [inView, setInView] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [run, setRun] = useState(0);
  const [sound, setSound] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting && e.intersectionRatio > 0.45), { threshold: [0, 0.45, 1] });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    setPlaying(inView && !userPaused && !reduce);
  }, [inView, userPaused, reduce]);

  // drive the timeline (refs hold the clock; state only mirrors it for rendering)
  const idxRef = useRef(0);
  const elapsedRef = useRef(0);
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (t: number) => {
      elapsedRef.current += t - last;
      last = t;
      if (elapsedRef.current >= scenes[idxRef.current].ms) {
        elapsedRef.current = 0;
        const next = (idxRef.current + 1) % scenes.length;
        if (next === 0) setRun((r) => r + 1);
        idxRef.current = next;
        setIdx(next);
      }
      setElapsed(elapsedRef.current);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const jump = useCallback((i: number) => {
    idxRef.current = i;
    elapsedRef.current = 0;
    setIdx(i);
    setElapsed(0);
    setRun((r) => r + 1);
  }, []);

  const scene = scenes[idx];

  // sound: schedule this scene's cues (skipping any already passed if we resumed mid-scene)
  useEffect(() => {
    if (!playing || !sound) return;
    const offset = elapsedRef.current;
    const timers = (cues[scenes[idx].id] ?? [])
      .filter(([at]) => at >= offset)
      .map(([at, fx]) => window.setTimeout(fx, at - offset));
    return () => timers.forEach(clearTimeout);
  }, [idx, run, playing, sound]);

  const toggleSound = async () => {
    if (sound) {
      setMuted(true);
      setSound(false);
      return;
    }
    const ok = await unlockAudio();
    if (!ok) return;
    setMuted(false);
    setSound(true);
    if (userPaused) setUserPaused(false);
  };

  const controls = (compact: boolean) => (
    <FilmControls
      compact={compact}
      label={`${String(idx + 1).padStart(2, "0")} · ${scene.label}`}
      sound={sound}
      playing={playing}
      onSound={toggleSound}
      onReplay={() => jump(0)}
      onPlay={() => setUserPaused((p) => !p)}
    />
  );

  return (
    <div className={`mx-auto w-full max-w-[calc((100svh-120px)*16/9)] ${className}`}>
    <div
      ref={ref}
      className="group relative aspect-video w-full overflow-hidden rounded-[14px] bg-[#070707] [container-type:inline-size] ring-1 ring-white/8 sm:rounded-[22px]"
      role="region"
      aria-label={`Mova intro film, ${FILM_SECONDS} seconds. Scene ${idx + 1} of ${scenes.length}: ${scene.label}`}
    >
      {/* film grain + vignette */}
      <div aria-hidden className="dot-field absolute inset-0 opacity-40" />
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.75))]" />

      <AnimatePresence mode="wait">
        <motion.div
          key={`${scene.id}-${run}`}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03, filter: "blur(8px)" }}
          transition={{ duration: 0.5 }}
        >
          {reduce ? scenes[0].render() : scene.render()}
        </motion.div>
      </AnimatePresence>

      {/* story-style progress */}
      <div className="absolute inset-x-[2.2cqw] top-[1.6cqw] z-20 flex gap-[0.5cqw]">
        {scenes.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => jump(i)}
            aria-label={`Play scene ${i + 1}: ${s.label}`}
            className="h-[0.9cqw] min-h-2 flex-1 py-[0.3cqw]"
          >
            <span className="block h-full overflow-hidden rounded-full bg-white/15">
              <span
                className="block h-full rounded-full bg-white/85"
                style={{ width: i < idx ? "100%" : i === idx ? `${(elapsed / s.ms) * 100}%` : "0%" }}
              />
            </span>
          </button>
        ))}
      </div>

      {/* controls: overlaid on larger screens */}
      <div className="absolute bottom-[1.8cqw] left-[2.2cqw] right-[2.2cqw] z-20 hidden sm:block">{controls(false)}</div>
    </div>
    {/* controls: a bar under the film on small screens, so nothing covers the picture */}
    <div className="mt-2 sm:hidden">{controls(true)}</div>
    </div>
  );
}

function SoundIcon({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="size-4 sm:size-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M11 5 6 9H3v6h3l5 4V5z" fill="currentColor" stroke="none" />
      {on ? (
        <>
          <motion.path d="M15.5 8.5a5 5 0 0 1 0 7" animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1.2, repeat: Infinity }} />
          <motion.path d="M18.5 5.5a9 9 0 0 1 0 13" animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1.2, repeat: Infinity, delay: 0.2 }} />
        </>
      ) : (
        <path d="m16 9 5 6M21 9l-5 6" />
      )}
    </svg>
  );
}

function FilmControls({
  compact,
  label,
  sound,
  playing,
  onSound,
  onReplay,
  onPlay,
}: {
  compact: boolean;
  label: string;
  sound: boolean;
  playing: boolean;
  onSound: () => void;
  onReplay: () => void;
  onPlay: () => void;
}) {
  const base = "inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full font-medium backdrop-blur transition-colors";
  const size = compact ? "size-10" : "h-8 px-3 text-[12px]";
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="min-w-0 truncate font-mono text-[10px] uppercase tracking-[0.2em] text-white/50 sm:text-[max(10px,0.9cqw)] sm:tracking-[0.25em]">
        {label}
      </span>
      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={onSound}
          aria-pressed={sound}
          aria-label={sound ? "Mute sound effects" : "Turn on sound effects"}
          className={`${base} ${size} ${sound ? "bg-white text-black" : "bg-white/10 text-white/85 hover:bg-white/20"}`}
        >
          <SoundIcon on={sound} />
          {!compact && (sound ? "Sound on" : "Sound")}
        </button>
        <button type="button" onClick={onReplay} aria-label="Replay film" className={`${base} ${size} bg-white/10 text-white/85 hover:bg-white/20`}>
          <span aria-hidden className="text-[15px] leading-none">↺</span>
          {!compact && "Replay"}
        </button>
        <button
          type="button"
          onClick={onPlay}
          aria-pressed={!playing}
          aria-label={playing ? "Pause film" : "Play film"}
          className={`${base} ${compact ? "size-10" : "h-8 px-4 text-[12px]"} font-semibold text-white`}
          style={{ background: MOVA_CORAL }}
        >
          <span aria-hidden className="text-[11px] leading-none">{playing ? "❚❚" : "▶"}</span>
          {!compact && (playing ? "Pause" : "Play")}
        </button>
      </div>
    </div>
  );
}
