# Erika Rigby — Author Landing Page (Next.js)

Modern, moody author portfolio site for **Erika Rigby** with a near-black background and a purple→blue accent gradient. Includes a Home hero, featured stories, About, a short-story archive with filtering, and dynamic story pages.

## Tech

- Next.js App Router
- TypeScript
- Tailwind CSS
- Responsive, mobile-first layout
- Local story data (no backend)

## Routes

- `/` Home (hero, featured stories, about preview, newsletter signup)
- `/short-stories` Archive (genre filter + search)
- `/short-stories/[slug]` Dynamic story page (generated from local data)
- `/about` Longer bio + themes

## Getting started

Install deps (already done if you used `create-next-app`):

```bash
npm install
```

Run the dev server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Start production server:

```bash
npm run start
```

## Project structure

- `src/app/` App Router routes + layout
- `src/components/` Reusable UI components (Navbar, Hero, StoryCard, etc.)
- `src/data/stories.ts` Local story dataset + slug generation
- `src/app/globals.css` Theme tokens (near-black + purple/blue)

## Notes

- Newsletter form is **frontend-only** by design (no network calls).
- Replace placeholder copy and story content as you publish real work.

# personalwebsite
