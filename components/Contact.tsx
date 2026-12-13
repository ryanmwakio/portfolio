"use client";

import { motion } from "framer-motion";
import { CTA } from "./Process";
import { profile, socials } from "@/lib/site";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-[1400px] px-4 pb-10 pt-24 sm:px-6">
      <div className="relative overflow-hidden rounded-[28px] bg-[#0a0a0a] px-6 py-14 sm:px-12 sm:py-20">
        <div aria-hidden className="dot-field absolute inset-y-0 right-0 w-2/3 opacity-60 [mask-image:linear-gradient(90deg,transparent,black_40%)]" />
        <div className="relative grid items-center gap-14 lg:grid-cols-2">
          <div>
            <h2 className="display text-[clamp(2.8rem,6vw,5.6rem)]">
              Getting started
              <br />
              with me <span className="accent">is simple</span>
            </h2>
            <p className="mt-14 max-w-xs text-[15px] font-medium leading-snug">
              Start with an email, or message me on LinkedIn if you prefer async.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <CTA href={`mailto:${profile.email}`} label="Email me" />
              <a
                href={socials[1].href}
                className="rounded-full border border-paper/70 px-6 py-3.5 text-[14px] font-semibold transition-colors hover:bg-paper hover:text-ink"
              >
                LinkedIn
              </a>
            </div>
          </div>
          <InstantCamera />
        </div>
      </div>

      {/* Keep calm + social pills on a pixel grid */}
      <div className="relative mt-6 overflow-hidden rounded-[28px] bg-coal">
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(#1f1f1f_1px,transparent_1px),linear-gradient(90deg,#1f1f1f_1px,transparent_1px)] bg-[size:64px_64px]"
        />
        <div className="relative flex flex-col items-center gap-10 px-6 pb-8 pt-16">
          <motion.div
            initial={{ rotate: -10, y: 40, opacity: 0 }}
            whileInView={{ rotate: -4, y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 70, damping: 11 }}
            whileHover={{ rotate: 2, scale: 1.03 }}
            className="w-60 rounded-2xl bg-signal px-6 py-10 text-center text-white shadow-[0_30px_60px_rgba(229,25,31,0.35)]"
          >
            <p className="display text-[44px] leading-[0.9]">KEEP CALM</p>
            <p className="accent my-1 text-[40px] text-white">and</p>
            <p className="display font-mono text-[34px] leading-[0.95]">git push</p>
          </motion.div>
          <ul className="flex w-full flex-wrap justify-center gap-3">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  className="display block rounded-2xl bg-panel/90 px-7 py-4 text-[clamp(1.5rem,3vw,2.4rem)] text-ash backdrop-blur transition-colors hover:bg-signal hover:text-white"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 px-2 text-[12px] text-smoke">
        <span>© {new Date().getFullYear()} {profile.name}. Built with Next.js & TypeScript.</span>
        <a href={profile.url} className="hover:text-paper">ryanmwakio.vercel.app</a>
        <a href="#top" className="hover:text-paper">Back to top ↑</a>
      </footer>
    </section>
  );
}

/** Silver/red instant camera that ejects a "polaroid" when it scrolls into view. */
function InstantCamera() {
  return (
    <div aria-hidden className="relative mx-auto h-[380px] w-[280px]">
      <div className="relative z-10 rounded-[26px] bg-gradient-to-b from-[#ececec] via-[#cfcfcf] to-[#9a9a9a] p-4 shadow-[0_40px_70px_rgba(0,0,0,0.6),inset_0_2px_0_white]">
        <div className="flex items-center justify-between gap-3">
          <div className="h-10 flex-1 rounded-md bg-gradient-to-b from-[#fff3d6] via-[#f3b66b] to-[#a8643a] shadow-inner" />
          <div className="size-10 rounded-md bg-[#151515] shadow-inner" />
        </div>
        <div className="mt-5 flex items-center justify-center gap-6">
          <span className="size-8 rounded-full bg-signal shadow-[inset_0_-3px_0_rgba(0,0,0,0.3)]" />
          <span className="grid size-24 place-items-center rounded-full bg-signal shadow-[0_6px_12px_rgba(0,0,0,0.4)]">
            <span className="grid size-16 place-items-center rounded-full bg-[#0d0d0d] ring-4 ring-[#2a2a2a]">
              <span className="size-5 rounded-full bg-[radial-gradient(circle_at_35%_35%,#8fb3ff,#1b1b3a_60%)]" />
            </span>
          </span>
          <span className="w-8" />
        </div>
        <div className="mt-5 h-3 rounded-full bg-[#1a1a1a] shadow-[inset_0_2px_3px_black]" />
      </div>
      <motion.div
        initial={{ y: -120 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
        className="absolute left-1/2 top-[205px] w-[210px] -translate-x-1/2 bg-paper p-2.5 pb-4 shadow-xl"
      >
        <div className="relative grid aspect-[4/3] place-items-center overflow-hidden bg-signal">
          <div className="dot-field absolute inset-0 opacity-40" />
          <span className="display relative text-5xl text-white">
            R<span className="accent text-white">m</span>
          </span>
        </div>
        <p className="mt-2 text-center text-[11px] font-semibold text-ink">Still shipping. Somehow.</p>
        <p className="text-center font-mono text-[8px] text-ink/50">shipping since day one</p>
      </motion.div>
    </div>
  );
}
