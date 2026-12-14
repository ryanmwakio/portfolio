"use client";

import { MOVA_CORAL } from "@/lib/mova";

/** "Event ticketing platform" label in the site's display + serif-accent type. */
export default function FlagshipTag({ index }: { index?: string }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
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
