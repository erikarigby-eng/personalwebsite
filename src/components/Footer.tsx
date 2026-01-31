const socials = [
  {
    label: "YouTube",
    href: "https://www.youtube.com/@rickbooksforlife/shorts",
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@rickybooksforlife",
  },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-serif text-lg text-foreground">Erika Rigby</p>
            <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
              Short fiction, crafted in shadows and light. Browse featured stories,
              learn more, or reach out.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-sm font-semibold text-foreground">Social</p>
            <ul className="flex flex-wrap gap-3" role="list">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted transition hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple2/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-md px-2 py-1"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Erika Rigby. All rights reserved.</p>
          <p className="opacity-80">
            Built with Next.js, TypeScript, and Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}

