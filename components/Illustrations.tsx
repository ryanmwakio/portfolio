"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

/* ---------- Pixel "</>" glyph on a red key, with rotating tab selector ---------- */
const PIXEL_CODE = [
  "0001000001000",
  "0010000010100",
  "0100000100010",
  "1000001000001",
  "0100010000010",
  "0010100000100",
  "0001000000000",
];

export function PixelKey() {
  const tabs = ["Interfaces", "APIs", "Mobile"];
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % tabs.length), 2200);
    return () => clearInterval(t);
  }, [tabs.length]);

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center gap-6">
      <div className="absolute left-0 right-0 top-6 flex justify-between px-4 text-[11px] text-smoke">
        {tabs.map((t, idx) => (
          <span key={t} className={`relative transition-colors ${idx === i ? "text-paper" : ""}`}>
            {idx === i && (
              <motion.span
                layoutId="tab-caret"
                className="absolute -top-4 left-1/2 -translate-x-1/2 text-signal"
              >
                ▼
              </motion.span>
            )}
            {t}
          </span>
        ))}
      </div>
      <motion.div
        key={i}
        initial={{ rotateX: 60, opacity: 0.4 }}
        animate={{ rotateX: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 160, damping: 14 }}
        className="mt-6 grid size-28 place-items-center rounded-[22px] bg-gradient-to-b from-[#2a2a2a] via-[#1a1a1a] to-signal shadow-[inset_0_2px_0_rgba(255,255,255,0.15),0_20px_40px_rgba(229,25,31,0.25)]"
      >
        <div className="grid grid-cols-[repeat(13,5px)] gap-[1px]">
          {PIXEL_CODE.join("")
            .split("")
            .map((c, k) => (
              <span key={k} className={`size-[5px] ${c === "1" ? "bg-white" : "bg-transparent"}`} />
            ))}
        </div>
      </motion.div>
    </div>
  );
}

/* ---------- AI toggle (actually clickable) ---------- */
export function AiToggle() {
  const [on, setOn] = useState(false);
  return (
    <div className="flex h-full w-full items-center justify-center">
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label="Toggle AI assist"
        onClick={() => setOn((v) => !v)}
        className="relative flex h-16 w-40 items-center rounded-full bg-[#0f0f0f] p-1.5 shadow-[inset_0_2px_8px_rgba(0,0,0,0.9),0_1px_0_rgba(255,255,255,0.06)]"
      >
        <motion.span
          layout
          transition={{ type: "spring", stiffness: 500, damping: 32 }}
          className={`z-10 grid h-full w-[52%] place-items-center rounded-full text-[12px] font-semibold ${
            on ? "ml-auto bg-signal text-white" : "bg-[#2b2b2b] text-paper"
          } shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]`}
        >
          {on ? "AI ON" : "OFF"}
        </motion.span>
        <span
          className={`absolute ${on ? "left-5" : "right-5"} flex gap-2 text-[15px] text-smoke`}
          aria-hidden
        >
          <span>✳</span>
          <span>◎</span>
        </span>
      </button>
    </div>
  );
}

/* ---------- Stacked pixel windows: HELLO WORLD ---------- */
export function HelloWindow() {
  return (
    <div className="tile-grid relative flex h-full w-full items-center justify-center">
      <motion.div
        whileHover={{ rotate: -4, y: -6 }}
        className="absolute h-24 w-36 translate-x-6 -translate-y-6 rotate-6 rounded-lg bg-signal-dark/80"
      />
      <motion.div
        whileHover={{ rotate: -2, y: -4 }}
        className="relative w-44 rounded-lg border border-white/10 bg-[#121212] p-3 font-mono text-[11px] shadow-2xl"
      >
        <div className="mb-3 flex items-center justify-between">
          <span className="text-signal">♥</span>
          <span className="flex gap-1">
            <i className="block h-1 w-3 bg-paper/70" />
            <i className="block h-1 w-3 bg-paper/70" />
            <i className="block h-1 w-3 bg-signal" />
          </span>
        </div>
        <p className="leading-tight tracking-widest">
          HELLO
          <br />
          WORLD<span className="caret">_</span>
        </p>
        <div className="mt-3 h-6 w-14 rounded-full bg-signal" />
      </motion.div>
    </div>
  );
}

/* ---------- Retro computer with a live-typing red screen ---------- */
const CODE = [
  "const brief = await connect(ryan);",
  "listen(brief.goals);",
  "architect(brief.context);",
  "ship(); // on time",
];

export function RetroComputer() {
  const [typed, setTyped] = useState("");
  useEffect(() => {
    const full = CODE.join("\n");
    let n = 0;
    const t = setInterval(() => {
      n = n >= full.length + 30 ? 0 : n + 1;
      setTyped(full.slice(0, n));
    }, 55);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="relative mx-auto w-[min(88vw,440px)] [perspective:1200px]">
      <div className="[transform:rotateY(-14deg)_rotateX(6deg)] rounded-[38px] bg-gradient-to-br from-[#e9e9e9] via-[#bdbdbd] to-[#8d8d8d] p-5 shadow-[30px_40px_80px_rgba(0,0,0,0.6),inset_0_2px_0_white]">
        <div className="rounded-[26px] bg-signal p-4 shadow-[inset_0_6px_14px_rgba(0,0,0,0.45)]">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-[#0b0b0b] p-5 font-mono text-[11px] leading-relaxed sm:text-[12.5px]">
            <p className="mb-2 text-[9px] uppercase tracking-[0.25em] text-white/35">
              Studio / Projects · 01:46
            </p>
            <p className="mb-3 font-semibold uppercase tracking-wider text-signal">
              Start a conversation
            </p>
            <pre className="whitespace-pre-wrap text-[#ff6a5f]">
              {typed}
              <span className="caret">▌</span>
            </pre>
            <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.03)_0_1px,transparent_1px_3px)]" />
          </div>
        </div>
        <div className="mt-5 flex items-center gap-4 px-3">
          <div className="h-3 flex-1 rounded-full bg-[#2b2b2b] shadow-[inset_0_2px_3px_black]">
            <div className="ml-6 h-full w-1/3 rounded-full bg-signal" />
          </div>
          <div className="size-7 rounded-md bg-signal shadow-[inset_0_-3px_0_rgba(0,0,0,0.3)]" />
        </div>
      </div>
    </div>
  );
}

/* ---------- Pixel checker backdrop ---------- */
export function PixelField({ seed = 7 }: { seed?: number }) {
  const cells = Array.from({ length: 8 * 14 }, (_, k) => {
    const r = Math.abs(Math.sin(k * 12.9898 + seed) * 43758.5453) % 1;
    return r > 0.86 ? "bg-signal" : r > 0.62 ? "bg-[#4a4a4a]" : r > 0.35 ? "bg-[#262626]" : "bg-[#141414]";
  });
  return (
    <div aria-hidden className="pixel-field absolute inset-0 grid grid-cols-8 grid-rows-14 sm:grid-cols-14 sm:grid-rows-8">
      {cells.map((c, k) => (
        <motion.div
          key={k}
          className={c}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: (k % 14) * 0.03 + Math.floor(k / 14) * 0.02 }}
        />
      ))}
    </div>
  );
}
