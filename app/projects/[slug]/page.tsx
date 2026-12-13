import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllProjectSlugs, getProjectBySlug, projects } from "@/data/projects";
import { CTA } from "@/components/Process";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = getProjectBySlug(slug);
  return p
    ? { title: `${p.title} — Ryan Mwakio`, description: p.description }
    : { title: "Project not found — Ryan Mwakio" };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const p = getProjectBySlug(slug);
  if (!p) notFound();

  const idx = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(idx + 1) % projects.length];
  const [first, ...rest] = p.title.split(" ");

  return (
    <main className="mx-auto max-w-[1400px] px-4 pb-16 pt-28 sm:px-6">
      <Link href="/#work" className="text-[13px] text-ash hover:text-paper">
        ← All work
      </Link>

      <header className="mt-10 border-b border-line pb-8">
        <div className="flex flex-wrap justify-between gap-4 font-mono text-[13px] text-signal">
          <span>{String(projects.length - idx).padStart(3, "0")} /</span>
          <span className="flex flex-wrap gap-4">
            {p.tech.slice(0, 4).map((t) => (
              <span key={t}>{t}</span>
            ))}
            <span className="text-ash">{p.category}</span>
          </span>
        </div>
        <h1 className="mt-8 text-[clamp(3rem,9vw,8rem)] leading-[0.95]">
          <span className="accent pr-2">{first}</span>
          <span className="display">{rest.join(" ")}</span>
        </h1>
      </header>

      <div className="mt-12 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-[clamp(1.2rem,2vw,1.6rem)] font-medium leading-snug">{p.longDescription}</p>
          <h2 className="mt-14 font-mono text-[12px] uppercase tracking-[0.25em] text-signal">The problem</h2>
          <p className="mt-4 text-[16px] leading-relaxed text-ash">{p.problem}</p>
          <h2 className="mt-12 font-mono text-[12px] uppercase tracking-[0.25em] text-signal">Inspired by</h2>
          <ul className="mt-4 space-y-2 text-[15px] text-ash">
            {p.inspirations.map((x) => (
              <li key={x}>— {x}</li>
            ))}
          </ul>
          {p.demoUrl && (
            <div className="mt-12">
              <CTA href={p.demoUrl} label="Visit live project" />
            </div>
          )}
        </div>
        <aside className="lg:col-span-5">
          <h2 className="font-mono text-[12px] uppercase tracking-[0.25em] text-signal">Why this stack</h2>
          <dl className="mt-4">
            {p.whyTechStack.map((t) => (
              <div key={t.name} className="border-t border-line py-5">
                <dt className="display text-2xl">{t.name}</dt>
                <dd className="mt-1.5 text-[14px] leading-relaxed text-ash">{t.reason}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      <section aria-label="Screens" className="mt-20 grid gap-5 md:grid-cols-2">
        {p.images.map((img, k) => (
          <figure key={img.src} className={k === 0 ? "md:col-span-2" : ""}>
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-coal ring-1 ring-white/5">
              <Image
                src={img.src}
                alt={img.caption}
                fill
                sizes={k === 0 ? "(min-width: 768px) 1400px, 100vw" : "(min-width: 768px) 700px, 100vw"}
                className="object-cover object-top"
                priority={k === 0}
              />
            </div>
            <figcaption className="mt-3 text-[13px] text-ash">{img.caption}</figcaption>
          </figure>
        ))}
      </section>

      <Link
        href={`/projects/${next.slug}`}
        className="group mt-24 block border-t border-line pt-10"
      >
        <p className="font-mono text-[12px] uppercase tracking-[0.25em] text-ash">Next project</p>
        <p className="display mt-4 text-[clamp(2.5rem,7vw,6rem)] transition-colors group-hover:text-signal">
          {next.title} →
        </p>
      </Link>
    </main>
  );
}
