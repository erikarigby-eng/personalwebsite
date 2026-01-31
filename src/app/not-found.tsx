import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <p className="text-sm tracking-widest uppercase text-muted">404</p>
      <h1 className="mt-3 font-serif text-3xl leading-tight text-transparent bg-clip-text bg-gradient-to-r from-brand-purple2 to-brand-blue2 sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-4 text-base leading-7 text-muted">
        The page you’re looking for doesn’t exist (or it moved). Try heading back
        to the short stories archive.
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-full border border-white/15 bg-black/30 px-6 py-3 text-sm font-semibold text-foreground transition hover:border-white/25 hover:bg-black/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple2/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          Go home
        </Link>
        <Link
          href="/short-stories"
          className="inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-black transition bg-gradient-to-r from-brand-purple2 to-brand-blue2 hover:from-brand-purple hover:to-brand-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue2/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          Read Short Stories
        </Link>
      </div>
    </div>
  );
}

