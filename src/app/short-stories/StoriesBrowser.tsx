"use client";

import { useMemo, useState } from "react";

import { SectionHeader } from "@/components/SectionHeader";
import { StoryCard } from "@/components/StoryCard";
import {
  type StoryGenreFilter,
  storyGenres,
  stories,
} from "@/data/stories";

export function StoriesBrowser() {
  const [genre, setGenre] = useState<StoryGenreFilter>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return stories.filter((s) => {
      const tags = s.tags ?? [];
      const matchesGenre = genre === "All" ? true : tags.includes(genre);
      const matchesQuery =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.teaser.toLowerCase().includes(q) ||
        tags.some((t) => t.toLowerCase().includes(q));
      return matchesGenre && matchesQuery;
    });
  }, [genre, query]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
      <SectionHeader
        eyebrow="Archive"
        title="Short Stories"
        description="Browse short stories and poems. Filter by tag or search by title, mood, or tag."
      />

      <div className="mt-8 grid gap-4 rounded-2xl border border-white/10 bg-surface/60 p-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="genre" className="text-sm font-medium text-foreground">
            Genre
          </label>
          <select
            id="genre"
            name="genre"
            value={genre}
            onChange={(e) => setGenre(e.target.value as StoryGenreFilter)}
            className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-foreground outline-none transition focus-visible:border-white/20 focus-visible:ring-2 focus-visible:ring-brand-blue2/60"
          >
            {storyGenres.map((g) => (
              <option key={g} value={g} className="bg-black text-white">
                {g}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="search" className="text-sm font-medium text-foreground">
            Search
          </label>
          <input
            id="search"
            name="search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, tag, or mood..."
            className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-foreground placeholder:text-muted/70 outline-none transition focus-visible:border-white/20 focus-visible:ring-2 focus-visible:ring-brand-purple2/60"
          />
        </div>
      </div>

      <p className="mt-4 text-sm text-muted" role="status" aria-live="polite">
        Showing <span className="text-foreground">{filtered.length}</span>{" "}
        {filtered.length === 1 ? "story" : "stories"}.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 motion-safe:animate-fade-up">
        {filtered.map((story) => (
          <StoryCard key={story.slug} story={story} />
        ))}
      </div>
    </div>
  );
}

