import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getStoryBySlug, stories } from "@/data/stories";
import { formatDate } from "@/lib/format";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return stories.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const story = getStoryBySlug(slug);
  if (!story) return { title: "Story Not Found" };

  return {
    title: story.title,
    description: story.teaser,
  };
}

export default async function StoryPage({ params }: Props) {
  const { slug } = await params;
  const story = getStoryBySlug(slug);
  if (!story) notFound();

  const isPoem = story.type === "Poem";
  const paragraphs = isPoem ? [] : story.content.split(/\n\s*\n/g);

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-16">
      <Link
        href="/short-stories"
        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/30 px-4 py-2 text-sm font-semibold text-foreground transition hover:border-white/25 hover:bg-black/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue2/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <span aria-hidden>←</span> Back to Short Stories
      </Link>

      <header className="mt-8 motion-safe:animate-fade-up">
        <h1 className="font-serif text-3xl leading-tight text-transparent bg-clip-text bg-gradient-to-r from-brand-purple2 to-brand-blue2 sm:text-4xl">
          {story.title}
        </h1>
        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
          <time dateTime={story.dateISO}>{formatDate(story.dateISO)}</time>
          <span aria-hidden className="opacity-40">
            •
          </span>
          <span>{story.readTimeMinutes} min read</span>
        </div>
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
      </header>

      <article className="mt-10 space-y-6 text-base leading-8 text-foreground/95 motion-safe:animate-fade-up">
        {isPoem ? (
          <p style={{ whiteSpace: "pre-wrap" }}>{story.content}</p>
        ) : (
          paragraphs.map((p) => (
            <p key={p} className="text-balance">
              {p}
            </p>
          ))
        )}
      </article>

      <div className="mt-12 rounded-2xl border border-white/10 bg-surface/60 p-6">
        <p className="text-sm text-muted">
          Want more? Browse the full archive for more stories.
        </p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/short-stories"
            className="inline-flex items-center justify-center rounded-full border border-white/15 bg-black/30 px-6 py-3 text-sm font-semibold text-foreground transition hover:border-white/25 hover:bg-black/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple2/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Explore more stories
          </Link>
        </div>
      </div>
    </div>
  );
}

