import Link from "next/link";
import Image from "next/image";

type Props = {
  id?: string;
  className?: string;
  headline: string;
  subheadline: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref?: string;
  secondaryLabel?: string;
};

export function Hero({
  id,
  className,
  headline,
  subheadline,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
}: Props) {
  const hasSecondary = Boolean(secondaryHref && secondaryLabel);
  const sectionClassName = ["relative overflow-hidden", className]
    .filter(Boolean)
    .join(" ");

  return (
    <section id={id} className={sectionClassName}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(900px circle at 20% 10%, rgba(168,85,247,.28), transparent 55%), radial-gradient(900px circle at 80% 0%, rgba(59,130,246,.22), transparent 55%), radial-gradient(800px circle at 50% 110%, rgba(168,85,247,.12), transparent 55%)",
        }}
      />
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-4 py-2 text-xs text-muted">
              <span className="h-2 w-2 rounded-full bg-gradient-to-r from-brand-purple2 to-brand-blue2 animate-subtle-pulse" />
              New stories, intermittently. Always honest.
            </p>

            <h1 className="mt-6 font-serif text-4xl leading-tight text-foreground sm:text-5xl lg:text-6xl">
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-brand-purple2 to-brand-blue2">
                {headline}
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg">
              {subheadline}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href={primaryHref}
                className="inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-black transition bg-gradient-to-r from-brand-purple2 to-brand-blue2 hover:from-brand-purple hover:to-brand-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue2/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                {primaryLabel}
              </Link>
              {hasSecondary ? (
                <Link
                  href={secondaryHref!}
                  className="inline-flex items-center justify-center rounded-full border border-white/15 bg-black/30 px-6 py-3 text-sm font-semibold text-foreground transition hover:border-white/25 hover:bg-black/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple2/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  {secondaryLabel}
                </Link>
              ) : null}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-surface/60 shadow-sm">
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(168,85,247,.22), rgba(59,130,246,.18)), radial-gradient(700px circle at 70% 20%, rgba(192,132,252,.28), transparent 55%), radial-gradient(700px circle at 20% 70%, rgba(96,165,250,.22), transparent 55%)",
                }}
              />
              <Image
                src="/hero-portrait.png"
                alt="Author portrait"
                fill
                priority
                sizes="(min-width: 1024px) 420px, (min-width: 640px) 420px, 100vw"
                className="object-cover opacity-90 mix-blend-screen"
              />
              <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,.05),rgba(0,0,0,.70))]" />
              <div className="relative flex h-full flex-col justify-end p-6">
                <p className="text-xs tracking-widest uppercase text-muted">
                  Author portfolio
                </p>
                <p className="mt-2 font-serif text-2xl text-foreground">
                  Erika Rigby
                </p>
                <p className="mt-2 text-sm leading-6 text-muted">
                  A portrait framed in purple and blue light.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

