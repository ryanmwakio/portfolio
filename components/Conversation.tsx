import { PixelField, RetroComputer } from "./Illustrations";

export default function Conversation() {
  return (
    <section aria-label="Start a conversation" className="relative overflow-hidden py-24 sm:py-32">
      <PixelField seed={3} />
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-transparent to-ink" />
      <a href="#contact" className="relative z-10 block transition-transform duration-500 hover:scale-[1.02]">
        <RetroComputer />
      </a>
    </section>
  );
}
