"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { MOVA_CORAL } from "@/lib/mova";

/** Browser chrome around a 16:10 screenshot; crossfades when `src` changes. */
export function BrowserFrame({
  src,
  alt,
  url = "mova.app",
  priority,
  className = "",
}: {
  src: string;
  alt: string;
  url?: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-[8px] bg-[#141414] sm:rounded-[14px] shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.07)] ${className}`}
    >
      <div className="flex items-center gap-1.5 border-b border-white/5 bg-[#1a1a1a] px-2.5 py-1.5 sm:gap-2 sm:px-3 sm:py-2">
        <span className="size-2 rounded-full bg-[#ff5f57] sm:size-2.5" />
        <span className="size-2 rounded-full bg-[#febc2e] sm:size-2.5" />
        <span className="size-2 rounded-full bg-[#28c840] sm:size-2.5" />
        <span className="mx-auto rounded-md bg-black/40 px-4 py-0.5 font-mono text-[9px] text-white/40 sm:px-10 sm:text-[10px]">
          {url}
        </span>
      </div>
      <div className="relative aspect-[16/10] bg-black">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={src}
            initial={{ opacity: 0, scale: 1.04, filter: "blur(6px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 900px, 100vw" className="object-cover object-top" priority={priority} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/** Phone with a bezel whose corners scale with its width (~13%), so it keeps a real phone's shape at any size. */
export function PhoneFrame({
  src,
  alt,
  priority,
  className = "",
}: {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={`[container-type:inline-size] ${className}`}>
      <div className="relative rounded-[14cqw] bg-gradient-to-b from-[#3a3a3a] to-[#161616] p-[2.4cqw] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.15)]">
        <div className="relative aspect-[720/1603] overflow-hidden rounded-[11.8cqw] bg-black">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={src}
              initial={{ y: "18%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "-10%", opacity: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 320px, 40vw" className="object-cover object-top" priority={priority} />
            </motion.div>
          </AnimatePresence>
          <span className="absolute left-1/2 top-[1.6%] h-[3.2%] w-[26%] -translate-x-1/2 rounded-full bg-black" />
        </div>
      </div>
    </div>
  );
}

/** The Mova wordmark: the "o" is a ring of 8 coral dots that spin and breathe. */
export function MovaLogo({ className = "", spin = true }: { className?: string; spin?: boolean }) {
  const dots = Array.from({ length: 8 }, (_, i) => {
    const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
    return { cx: 132 + Math.cos(a) * 23, cy: 30 + Math.sin(a) * 23, i };
  });
  return (
    <svg viewBox="0 0 298 60" className={className} role="img" aria-label="Mova">
      <g fill="none" stroke="#F4F1EA" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 54V26a20 20 0 0 1 40 0v28M46 26a20 20 0 0 1 40 0v28" />
        <path d="M178 6l25 48 25-48" />
        <circle cx="268" cy="30" r="24" />
        <path d="M292 6v48" />
      </g>
      <motion.g
        style={{ originX: "132px", originY: "30px", transformBox: "view-box" }}
        animate={spin ? { rotate: 360 } : undefined}
        transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
      >
        {dots.map((d) => (
          <motion.circle
            key={d.i}
            cx={d.cx}
            cy={d.cy}
            r="7"
            fill={MOVA_CORAL}
            animate={spin ? { r: [7, 5, 7] } : undefined}
            transition={{ duration: 1.6, repeat: Infinity, delay: d.i * 0.2, ease: "easeInOut" }}
          />
        ))}
      </motion.g>
    </svg>
  );
}
