import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
import { film } from "@/lib/mova";

const items = [
  { slug: "mova", title: "Mova", image: film.web.hero },
  ...projects.map((p) => ({ slug: p.slug, title: p.title.split(" — ")[0], image: p.image })),
];

/** A single slow row of project screens. */
export default function ProjectReel() {
  return (
    <div className="reel overflow-hidden">
      <div className="marquee flex w-max" style={{ animationDuration: "70s" }}>
        {[...items, ...items].map((p, i) => {
          const duplicate = i >= items.length;
          return (
            // Spacing is padding, not flex gap, so the -50% loop point lines up exactly.
            <div key={`${p.slug}-${i}`} className="shrink-0 pr-6 sm:pr-10" aria-hidden={duplicate}>
              <Link href={`/projects/${p.slug}`} tabIndex={duplicate ? -1 : 0} className="group block w-[260px] sm:w-[400px]">
                <span className="relative block aspect-[16/10] overflow-hidden rounded-xl bg-panel">
                  <Image
                    src={p.image}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 400px, 260px"
                    className="object-cover object-top"
                  />
                </span>
                <span className="mt-3 block text-[13px] text-ash transition-colors group-hover:text-paper group-focus-visible:text-paper">
                  {p.title}
                </span>
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
