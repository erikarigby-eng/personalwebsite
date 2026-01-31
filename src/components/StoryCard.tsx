import Link from "next/link";

import type { Story } from "@/data/stories";
import { formatDate } from "@/lib/format";

type Props = {
  story: Story;
};

export function StoryCard({ story }: Props) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-white/10 bg-surface/60 p-6 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-surface/80">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(800px circle at var(--x, 50%) var(--y, 50%), rgba(168,85,247,.18), transparent 50%), radial-gradient(700px circle at 20% 0%, rgba(59,130,246,.14), transparent 45%)",
        }}
      />

      <div className="relative">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-muted">
          <time dateTime={story.dateISO}>{formatDate(story.dateISO)}</time>
          <span aria-hidden className="opacity-40">
            •
          </span>
          <span>{story.readTimeMinutes} min read</span>
        </div>

        <h3 className="mt-3 font-serif text-xl leading-snug text-foreground">
          {story.title}
        </h3>

        <p className="mt-3 text-sm leading-6 text-muted">{story.teaser}</p>

        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Story tags">
          {(story.tags ?? []).map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-white/10 bg-black/30 px-2.5 py-1 text-xs text-foreground/90"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-6">
          <Link
            href={`/short-stories/${story.slug}`}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-4 py-2 text-sm font-medium text-foreground transition hover:border-white/20 hover:bg-black/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue2/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Read More
            <span aria-hidden className="transition group-hover:translate-x-0.5">
              →
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}

