/**
 * Tiny synthesized sound-effects kit for the Mova film (Web Audio API).
 * Every sound is generated in code: no audio files, nothing to license.
 * The AudioContext is only created after a user gesture (browser autoplay rules).
 */

type Ctx = { ac: AudioContext; out: GainNode; noise: AudioBuffer };

let ctx: Ctx | null = null;

function get(): Ctx | null {
  if (typeof window === "undefined") return null;
  if (ctx) return ctx;
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  const ac = new AC();
  const out = ac.createGain();
  out.gain.value = 0.32;
  // gentle glue so overlapping cues never clip
  const comp = ac.createDynamicsCompressor();
  comp.threshold.value = -18;
  comp.ratio.value = 4;
  out.connect(comp).connect(ac.destination);
  const noise = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
  const d = noise.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  ctx = { ac, out, noise };
  return ctx;
}

/** Call from a click/tap handler to unlock audio. */
export async function unlockAudio() {
  const c = get();
  if (c && c.ac.state !== "running") await c.ac.resume();
  return !!c;
}

export function setMuted(muted: boolean) {
  const c = ctx;
  if (!c) return;
  c.out.gain.setTargetAtTime(muted ? 0 : 0.32, c.ac.currentTime, 0.05);
}

function tone(freq: number, dur: number, opts: { type?: OscillatorType; vol?: number; at?: number; slideTo?: number; attack?: number } = {}) {
  const c = get();
  if (!c || c.ac.state !== "running") return;
  const t = c.ac.currentTime + (opts.at ?? 0);
  const o = c.ac.createOscillator();
  const g = c.ac.createGain();
  o.type = opts.type ?? "sine";
  o.frequency.setValueAtTime(freq, t);
  if (opts.slideTo) o.frequency.exponentialRampToValueAtTime(opts.slideTo, t + dur);
  const v = opts.vol ?? 0.5;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(v, t + (opts.attack ?? 0.008));
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.out);
  o.start(t);
  o.stop(t + dur + 0.05);
}

function noiseBurst(dur: number, opts: { from?: number; to?: number; vol?: number; at?: number; q?: number; type?: BiquadFilterType } = {}) {
  const c = get();
  if (!c || c.ac.state !== "running") return;
  const t = c.ac.currentTime + (opts.at ?? 0);
  const src = c.ac.createBufferSource();
  src.buffer = c.noise;
  const f = c.ac.createBiquadFilter();
  f.type = opts.type ?? "bandpass";
  f.Q.value = opts.q ?? 1.2;
  f.frequency.setValueAtTime(opts.from ?? 400, t);
  f.frequency.exponentialRampToValueAtTime(opts.to ?? 3000, t + dur);
  const g = c.ac.createGain();
  const v = opts.vol ?? 0.4;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(v, t + dur * 0.45);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f).connect(g).connect(c.out);
  src.start(t, Math.random());
  src.stop(t + dur + 0.05);
}

export const sfx = {
  /** scene transition */
  whoosh: () => noiseBurst(0.55, { from: 300, to: 4200, vol: 0.35, q: 0.9 }),
  /** soft reverse swell into the logo */
  riser: () => {
    noiseBurst(1.3, { from: 200, to: 6000, vol: 0.22, q: 0.7 });
    tone(110, 1.4, { type: "sine", vol: 0.18, slideTo: 220, attack: 0.9 });
  },
  /** phone / card lands */
  pop: () => {
    tone(520, 0.09, { type: "triangle", vol: 0.35, slideTo: 260 });
    noiseBurst(0.05, { from: 2500, to: 1200, vol: 0.08, q: 3 });
  },
  /** word / chip tick */
  tick: () => tone(1800 + Math.random() * 200, 0.025, { type: "square", vol: 0.05 }),
  /** counter tick, pitch rising with progress 0..1 */
  count: (p: number) => tone(700 + p * 900, 0.03, { type: "triangle", vol: 0.08 }),
  /** gentle bell */
  ding: () => {
    tone(1318.5, 0.9, { vol: 0.22 });
    tone(2637, 0.6, { vol: 0.06 });
  },
  /** brand chime: the logo resolving */
  chime: () => [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 1.4 - i * 0.15, { vol: 0.16, at: i * 0.09 })),
  /** "You're in!": bright major arpeggio + sparkle */
  success: () => {
    [587.33, 739.99, 880, 1174.66, 1479.98].forEach((f, i) => tone(f, 0.9, { type: "triangle", vol: 0.16, at: i * 0.07 }));
    for (let i = 0; i < 8; i++) tone(2400 + Math.random() * 2400, 0.12, { vol: 0.04, at: 0.15 + i * 0.05 });
  },
  /** cash register: payment confirmed */
  kaching: () => {
    noiseBurst(0.08, { from: 3000, to: 1500, vol: 0.18, q: 4 });
    tone(2093, 0.7, { vol: 0.2, at: 0.06 });
    tone(2637, 0.9, { vol: 0.16, at: 0.12 });
    tone(3136, 0.8, { vol: 0.08, at: 0.12 });
  },
  /** rubber stamp: ADMITTED */
  thud: () => {
    tone(140, 0.28, { type: "sine", vol: 0.6, slideTo: 50 });
    noiseBurst(0.12, { from: 900, to: 200, vol: 0.3, q: 0.8, type: "lowpass" });
  },
  /** scanner beep */
  beep: () => {
    tone(1760, 0.08, { type: "square", vol: 0.08 });
    tone(2349, 0.12, { type: "square", vol: 0.08, at: 0.1 });
  },
};

/** Per-scene cue sheets: [ms after scene start, effect]. */
export const cues: Record<string, [number, () => void][]> = {
  logo: [
    [0, sfx.riser],
    [950, sfx.chime],
  ],
  tapin: [
    [0, sfx.whoosh],
    [120, sfx.tick],
    [380, sfx.tick],
    [640, sfx.tick],
    [700, sfx.pop],
  ],
  feed: [
    [0, sfx.whoosh],
    [250, sfx.pop],
    [430, sfx.pop],
    [610, sfx.pop],
  ],
  pick: [
    [0, sfx.whoosh],
    [450, sfx.pop],
    ...Array.from({ length: 18 }, (_, i) => [850 + i * 75, () => sfx.count(i / 17)] as [number, () => void]),
    [2250, sfx.ding],
  ],
  seat: [
    [0, sfx.riser],
    [600, sfx.pop],
    [1000, sfx.whoosh],
    [1450, sfx.beep],
  ],
  pay: [
    [0, sfx.whoosh],
    [1500, sfx.pop],
    [2650, sfx.kaching],
  ],
  in: [
    [150, sfx.success],
    [600, sfx.pop],
    [900, sfx.pop],
  ],
  door: [
    [0, sfx.whoosh],
    [700, sfx.beep],
    [950, sfx.thud],
    ...Array.from({ length: 16 }, (_, i) => [1350 + i * 95, () => sfx.count(i / 15)] as [number, () => void]),
    [2950, sfx.ding],
  ],
  stack: [
    [0, sfx.whoosh],
    ...Array.from({ length: 16 }, (_, i) => [650 + i * 60, sfx.tick] as [number, () => void]),
    [2050, sfx.chime],
  ],
};
