"use client";

import { motion } from "framer-motion";
import { MOVA_CORAL } from "@/lib/mova";

/** "★ Flagship · Event ticketing platform" label in the site's display + serif-accent type. */
export default function FlagshipTag({ index }: { index?: string }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <span
        className="inline-flex items-center gap-2 rounded-full py-1.5 pl-2 pr-4 text-[15px] font-semibold tracking-[-0.02em] text-white shadow-[0_8px_30px_-8px_rgba(255,59,92,0.7)]"
        style={{ background: MOVA_CORAL }}
      >
        <motion.span
          aria-hidden
          className="grid size-6 place-items-center rounded-full bg-white/20 text-[13px]"
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        >
          ★
        </motion.span>
        Flagship
      </span>
      <span className="flex items-baseline gap-2 text-[clamp(1.05rem,1.6vw,1.35rem)] leading-none">
        {index && <span className="font-mono text-[12px] text-smoke">{index} /</span>}
        <span className="display text-paper/90">Event ticketing</span>
        <span className="accent" style={{ color: MOVA_CORAL }}>
          platform
        </span>
      </span>
    </div>
  );
}
