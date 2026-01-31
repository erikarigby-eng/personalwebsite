"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  { href: "/#home", label: "Home", sectionId: "home", routeMatch: "/" },
  {
    href: "/#short-stories",
    label: "Short Stories",
    sectionId: "short-stories",
    routeMatch: "/short-stories",
  },
  { href: "/#about", label: "About", sectionId: "about", routeMatch: "/about" },
] as const;

type SectionId = (typeof nav)[number]["sectionId"];

function isRouteActive(pathname: string, routeMatch: string) {
  if (routeMatch === "/") return pathname === "/";
  return pathname.startsWith(routeMatch);
}

function isSectionId(value: string): value is SectionId {
  return nav.some((n) => n.sectionId === value);
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const panelId = useId();

  // Ensure the active section always has a value on first render.
  // If there is no hash (or an unknown hash), default to "home".
  const initialActiveSectionId: SectionId = (() => {
    if (typeof window === "undefined") return "home";
    const hash = window.location.hash;
    const fromHash = hash.startsWith("#") ? hash.slice(1) : "";
    return isSectionId(fromHash) ? fromHash : "home";
  })();

  const [activeSectionId, setActiveSectionId] = useState<SectionId>(initialActiveSectionId);
  const sectionMetricsRef = useRef<
    Map<SectionId, { ratio: number; top: number; lastSeen: number }>
  >(new Map());
  const lastActiveRef = useRef<SectionId>(initialActiveSectionId);
  const rafRef = useRef<number | null>(null);

  const sectionIds = useMemo(
    () => nav.map((n) => n.sectionId),
    []
  );

  useEffect(() => {
    if (pathname !== "/") return;
    if (typeof window === "undefined") return;
    if (typeof IntersectionObserver === "undefined") return;

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];
    if (elements.length === 0) return;

    sectionMetricsRef.current = new Map();

    const thresholds = [0, 0.1, 0.25, 0.4, 0.6, 0.8, 1];
    const observer = new IntersectionObserver(
      (entries) => {
        const now = typeof performance !== "undefined" ? performance.now() : Date.now();
        for (const entry of entries) {
          const id = (entry.target as HTMLElement).id as SectionId;
          // Never allow a missing/undefined active section; if we observe an unexpected id,
          // ignore it rather than poisoning state.
          if (!sectionIds.includes(id)) continue;

          const ratio = entry.isIntersecting ? entry.intersectionRatio : 0;
          const top = entry.boundingClientRect.top;
          sectionMetricsRef.current.set(id, { ratio, top, lastSeen: now });
        }

        if (rafRef.current != null) return;
        rafRef.current = window.requestAnimationFrame(() => {
          rafRef.current = null;

          const EPS = 0.001;
          const MIN_RATIO_DELTA = 0.05;

          const currentId = lastActiveRef.current;
          const currentMetrics = sectionMetricsRef.current.get(currentId);
          const currentRatio = currentMetrics?.ratio ?? 0;

          // Pick the section with the highest intersection ratio.
          // Tie-breaker: closest to the top of the viewport; if still tied,
          // prefer the most recently updated entry.
          let bestId: SectionId = currentId;
          let bestRatio = currentRatio;
          let bestTop = currentMetrics?.top ?? Number.POSITIVE_INFINITY;
          let bestLastSeen = currentMetrics?.lastSeen ?? -1;

          for (const id of sectionIds) {
            const m = sectionMetricsRef.current.get(id);
            const ratio = m?.ratio ?? 0;
            const top = m?.top ?? Number.POSITIVE_INFINITY;
            const lastSeen = m?.lastSeen ?? -1;

            if (ratio > bestRatio + EPS) {
              bestId = id;
              bestRatio = ratio;
              bestTop = top;
              bestLastSeen = lastSeen;
              continue;
            }

            if (Math.abs(ratio - bestRatio) <= EPS) {
              const dist = Math.abs(top);
              const bestDist = Math.abs(bestTop);
              if (dist < bestDist - 0.5) {
                bestId = id;
                bestRatio = ratio;
                bestTop = top;
                bestLastSeen = lastSeen;
                continue;
              }

              if (Math.abs(dist - bestDist) <= 0.5 && lastSeen > bestLastSeen) {
                bestId = id;
                bestRatio = ratio;
                bestTop = top;
                bestLastSeen = lastSeen;
              }
            }
          }

          // If nothing is visible (brief IO gaps), keep the previous active section.
          if (bestRatio <= 0) return;

          // Tame rapid switching: only switch when the new section is meaningfully
          // more visible than the current one (or when the current is barely visible).
          const shouldSwitch =
            bestId !== currentId &&
            (bestRatio >= currentRatio + MIN_RATIO_DELTA || currentRatio < 0.02);

          if (!shouldSwitch) return;
          lastActiveRef.current = bestId;
          setActiveSectionId(bestId);
        });
      },
      {
        root: null,
        // Make a section "active" before it fully leaves/enters.
        // This reduces flicker when you're between sections.
        rootMargin: "0px 0px -55% 0px",
        threshold: thresholds,
      }
    );

    for (const el of elements) observer.observe(el);
    return () => {
      if (rafRef.current != null) window.cancelAnimationFrame(rafRef.current);
      observer.disconnect();
    };
  }, [pathname, sectionIds]);

  useEffect(() => {
    if (!open) return;
    // Close the mobile panel after navigation (async to satisfy eslint rule).
    const timeoutId = window.setTimeout(() => setOpen(false), 0);
    return () => window.clearTimeout(timeoutId);
  }, [pathname, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-background/70 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6"
        aria-label="Primary navigation"
      >
        <div aria-hidden className="w-0" />

        <div className="flex items-center gap-2 sm:gap-3">
          <ul className="hidden items-center gap-2 sm:flex" role="list">
            {nav.map((item) => {
              const active =
                pathname === "/"
                  ? activeSectionId === item.sectionId
                  : isRouteActive(pathname, item.routeMatch);
              const base =
                "rounded-full px-3 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue2/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background";

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => {
                      if (pathname !== "/") return;
                      lastActiveRef.current = item.sectionId;
                      setActiveSectionId(item.sectionId);
                    }}
                    className={`${base} ${
                      active
                        ? // Active pill: fully define fill + text color and ensure hover/focus never
                          // "falls back" to a white background during rapid scroll updates.
                          "border border-brand-purple/30 bg-brand-purple/20 text-foreground shadow-glow hover:bg-brand-purple/20 hover:text-foreground focus-visible:bg-brand-purple/20"
                        : "text-muted hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Mobile: menu */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={panelId}
            className="sm:hidden rounded-full border border-white/15 bg-black/30 px-3 py-2 text-sm font-semibold text-foreground transition hover:border-white/25 hover:bg-black/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple2/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Menu
          </button>
        </div>
      </nav>

      {open ? (
        <div className="sm:hidden">
          <div
            className="fixed inset-0 z-50"
            aria-label="Mobile navigation"
          >
            <button
              type="button"
              className="absolute inset-0 bg-black/60 backdrop-blur"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
            />
            <div
              id={panelId}
              role="dialog"
              aria-modal="true"
              className="absolute left-4 right-4 top-16 rounded-2xl border border-white/10 bg-surface/95 p-4 shadow-glow"
            >
              <div className="flex items-center justify-between">
              <span aria-hidden />
                <button
                  type="button"
                  className="rounded-full border border-white/15 bg-black/30 px-3 py-2 text-sm font-semibold text-foreground transition hover:border-white/25 hover:bg-black/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue2/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  onClick={() => setOpen(false)}
                >
                  Close
                </button>
              </div>

              <ul className="mt-4 space-y-2" role="list">
                {nav.map((item) => {
                  const active =
                    pathname === "/"
                      ? activeSectionId === item.sectionId
                      : isRouteActive(pathname, item.routeMatch);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        onClick={() => {
                          if (pathname !== "/") return;
                          lastActiveRef.current = item.sectionId;
                          setActiveSectionId(item.sectionId);
                        }}
                        className={`flex items-center justify-between rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm font-semibold transition hover:border-white/20 hover:bg-black/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple2/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                          active
                            ? "border-brand-purple/30 bg-brand-purple/15 text-foreground shadow-glow hover:bg-brand-purple/15 focus-visible:bg-brand-purple/15"
                            : "text-muted"
                        }`}
                      >
                        {item.label}
                        <span aria-hidden>→</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}

