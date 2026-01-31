import type { Metadata } from "next";
import Link from "next/link";

import { SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "About",
  description: "Learn more about Erika Rigby and her writing themes.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7 motion-safe:animate-fade-up">
          <SectionHeader
            eyebrow="About"
            title="I write stories that feel like a bruise and a blessing."
            description="This is original placeholder copy. Replace it with your real bio when ready."
          />

          <div className="mt-8 space-y-6 text-base leading-8 text-foreground/95">
            <p>
              I’m Erika. I read a lot, think a lot about stories, and probably
              overthink why certain books hit harder than others.
            </p>
            <p>
              I love YA, I love character-driven stories, and I’m really interested
              in the difference between how books are taught in school and how they
              feel when you read them on your own. Some books ask you to analyze
              first. Others ask you to care first. That difference matters to me.
            </p>
            <p>
              This space is where I talk about what I’m reading, what I’m writing,
              and why stories still matter — especially when you’re a teenager and
              everything feels a little too big already.
            </p>
          </div>

          <div className="mt-10 rounded-2xl border border-white/10 bg-surface/60 p-6">
            <p className="text-sm font-semibold text-foreground">
              Writing themes
            </p>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li>Distance and intimacy</li>
              <li>Unreliable light, reliable desire</li>
              <li>Choices that ripple</li>
              <li>Soft-speculative twists in grounded worlds</li>
              <li>Hope that refuses to be loud</li>
            </ul>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/short-stories"
              className="inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-black transition bg-gradient-to-r from-brand-purple2 to-brand-blue2 hover:from-brand-purple hover:to-brand-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue2/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Read Short Stories
            </Link>
          </div>
        </div>

        <aside className="lg:col-span-5 motion-safe:animate-fade-up">
          <div className="sticky top-24 rounded-3xl border border-white/10 bg-surface/70 p-6">
            <p className="text-xs tracking-widest uppercase text-muted">
              A note on voice
            </p>
            <p className="mt-3 font-serif text-2xl text-foreground">
              Sleek, moody, high-contrast.
            </p>
            <p className="mt-3 text-sm leading-6 text-muted">
              This site is designed to feel like an author jacket flap: minimal,
              elegant, and a little haunted—in purple and blue light.
            </p>
            <div className="mt-6 h-28 rounded-2xl border border-white/10 bg-black/30 relative overflow-hidden">
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(168,85,247,.22), rgba(59,130,246,.18)), radial-gradient(400px circle at 20% 30%, rgba(192,132,252,.25), transparent 55%), radial-gradient(400px circle at 80% 70%, rgba(96,165,250,.22), transparent 55%)",
                }}
              />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

