import Link from "next/link";

export default function Logo({ size = "sm" }: { size?: "sm" | "xl" }) {
  const cls =
    size === "xl"
      ? "text-[clamp(3.25rem,9vw,8.5rem)]"
      : "text-[1.35rem]";
  return (
    <Link
      href="/"
      aria-label="Ryan Mwakio — home"
      className={`display inline-flex items-baseline whitespace-nowrap ${cls}`}
    >
      ryanmwakio
      <span className="accent ml-[0.06em] pr-[0.08em]">.dev</span>
    </Link>
  );
}
