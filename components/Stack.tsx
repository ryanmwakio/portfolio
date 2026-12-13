"use client";

import { motion } from "framer-motion";
import { stack } from "@/lib/site";

export default function Stack() {
  return (
    <section id="stack" className="mx-auto max-w-[1400px] px-4 py-24 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-12">
        <h2 className="display text-[clamp(2.8rem,6vw,5.5rem)] lg:col-span-4">
          The <span className="accent">toolbox</span>
        </h2>
        <div className="space-y-8 lg:col-span-8">
          {stack.map((row, r) => (
            <div key={row.group} className="grid gap-3 sm:grid-cols-[8rem_1fr]">
              <p className="pt-3 font-mono text-[12px] uppercase tracking-[0.2em] text-signal">{row.group}</p>
              <ul className="flex flex-wrap gap-2">
                {row.items.map((t, k) => (
                  <motion.li
                    key={t}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: r * 0.04 + k * 0.04 }}
                    className="display cursor-default rounded-xl bg-coal px-4 py-2.5 text-[22px] text-ash transition-colors hover:bg-signal hover:text-white"
                  >
                    {t}
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
