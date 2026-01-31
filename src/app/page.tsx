import Link from "next/link";

import { Hero } from "@/components/Hero";
import { SectionHeader } from "@/components/SectionHeader";
import { StoryCard } from "@/components/StoryCard";
import { stories } from "@/data/stories";

export default function Home() {
  const featured = stories.slice(0, 3);

  return (
    <div>
      <Hero
        id="home"
        className="scroll-mt-24"
        headline="Erika Rigby"
        subheadline="High-contrast, moody short fiction—crafted for late nights, bright mornings, and the in-between."
        primaryHref="/short-stories"
        primaryLabel="Read Short Stories"
      />

      <section
        id="short-stories"
        className="scroll-mt-24 mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 motion-safe:animate-fade-up"
      >
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow="Featured"
            title="Featured Short Stories"
            description="A small selection of recent work—new worlds, familiar feelings."
          />
          <Link
            href="/short-stories"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/30 px-4 py-2 text-sm font-semibold text-foreground transition hover:border-white/25 hover:bg-black/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue2/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            View all
            <span aria-hidden>→</span>
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((story) => (
            <StoryCard key={story.slug} story={story} />
          ))}
        </div>
      </section>

      <section
        id="about"
        className="scroll-mt-24 mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 motion-safe:animate-fade-up"
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-12">
            <SectionHeader
              eyebrow="About"
              title="A modern author portfolio, built for atmosphere."
              description="I’m Erika. I read a lot, think a lot about stories, and probably overthink why certain books hit harder than others. I love YA, I love character-driven stories, and I’m really interested in the difference between how books are taught in school and how they feel when you read them on your own. Some books ask you to analyze first. Others ask you to care first. That difference matters to me."
            />
            <p className="mt-6 text-base leading-7 text-muted">
              This space is where I talk about what I’m reading, what I’m writing,
              and why stories still matter — especially when you’re a teenager and
              everything feels a little too big already.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/short-stories"
                className="inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-black transition bg-gradient-to-r from-brand-purple2 to-brand-blue2 hover:from-brand-purple hover:to-brand-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue2/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Explore stories
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
