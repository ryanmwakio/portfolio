import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
import { film } from "@/lib/mova";

const items = [
  { slug: "mova", title: "Mova", category: "Ticketing", image: film.web.hero },
  ...projects.map((p) => ({ slug: p.slug, title: p.title.split(" — ")[0], category: p.category, image: p.image })),
];

// The second row starts halfway through so the same project never sits above itself.
const rows = [items, [...items.slice(items.length / 2), ...items.slice(0, items.length / 2)]];

/** Tilted two-row reel of project screens, the rows drifting in opposite directions. */
export default function ProjectReel() {
  return (
    <div className="overflow-hidden py-12 sm:py-20">
      <div className="reel -mx-16 -rotate-3 space-y-4 sm:space-y-5">
        {rows.map((row, r) => (
          <div key={r} className="reel-row" aria-hidden={r > 0}>
            <div
              className="marquee flex w-max"
              style={{ animationDuration: r ? "70s" : "55s", animationDirection: r ? "reverse" : "normal" }}
            >
              {[...row, ...row].map((p, i) => {
                const duplicate = r > 0 || i >= row.length;
                return (
                  // Spacing is padding, not flex gap, so the -50% loop point lines up exactly.
                  <div key={`${p.slug}-${i}`} className="shrink-0 pr-4 sm:pr-5" aria-hidden={duplicate}>
                    <Link
                      href={`/projects/${p.slug}`}
                      tabIndex={duplicate ? -1 : 0}
                      className="reel-card group block w-[250px] overflow-hidden rounded-xl border border-line bg-panel outline-none hover:border-signal focus-visible:border-signal sm:w-[360px]"
                    >
                      <span aria-hidden className="flex gap-1.5 border-b border-line px-3 py-2.5">
                        <span className="size-2 rounded-full bg-signal" />
                        <span className="size-2 rounded-full bg-smoke" />
                        <span className="size-2 rounded-full bg-smoke" />
                      </span>
                      <span className="relative block aspect-[16/10] overflow-hidden">
                        <Image
                          src={p.image}
                          alt={`${p.title} screenshot`}
                          fill
                          sizes="(min-width: 640px) 360px, 250px"
                          className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        />
                      </span>
                      <span className="flex items-center justify-between gap-3 border-t border-line px-3 py-2.5">
                        <span className="truncate text-[13px] font-medium text-paper">{p.title}</span>
                        <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-ash">
                          {p.category}
                        </span>
                      </span>
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
