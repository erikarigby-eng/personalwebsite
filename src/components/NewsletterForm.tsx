"use client";

import { useMemo, useState } from "react";

type Props = {
  variant?: "inline" | "card";
};

function isValidEmail(value: string) {
  // Conservative validation (UI-only). Server should still validate if added later.
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function NewsletterForm({ variant = "card" }: Props) {
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const error = useMemo(() => {
    if (!touched) return "";
    if (!email.trim()) return "Email is required.";
    if (!isValidEmail(email.trim())) return "Enter a valid email address.";
    return "";
  }, [email, touched]);

  const isDisabled = Boolean(error) || !email.trim();

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setTouched(true);
        if (error || !email.trim()) return;
        // Frontend-only: we intentionally do not send data anywhere.
        setSubmitted(true);
      }}
      className={
        variant === "card"
          ? "rounded-2xl border border-white/10 bg-surface/70 p-6 shadow-sm"
          : ""
      }
      aria-label="Newsletter signup"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <div className="w-full">
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setTouched(true)}
            className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-foreground placeholder:text-muted/70 outline-none transition focus-visible:border-white/20 focus-visible:ring-2 focus-visible:ring-brand-purple2/60"
          />
          {error ? (
            <p className="mt-2 text-sm text-brand-purple2" role="alert">
              {error}
            </p>
          ) : null}
          {submitted ? (
            <p className="mt-2 text-sm text-muted" role="status">
              Thanks—you are on the list (placeholder UI only).
            </p>
          ) : null}
        </div>

        <button
          type="submit"
          disabled={isDisabled}
          className="inline-flex shrink-0 items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold text-black transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue2/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 bg-gradient-to-r from-brand-purple2 to-brand-blue2 hover:from-brand-purple hover:to-brand-blue"
        >
          Join Newsletter
        </button>
      </div>
    </form>
  );
}

