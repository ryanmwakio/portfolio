import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <p className="font-mono text-[13px] text-signal">404 /</p>
        <h1 className="display mt-4 text-[clamp(3rem,10vw,8rem)]">
          Not <span className="accent">found</span>
        </h1>
        <Link href="/" className="mt-8 inline-block text-ash hover:text-paper">
          ← Back home
        </Link>
      </div>
    </main>
  );
}
