# OBlossom Studio — oblossom.xyz

Independent Digital Studio website. Next.js 15 (static export) + TypeScript + Tailwind CSS v4 + Lucide icons.
No backend, no paid services — the inquiry form opens a pre-filled `mailto:` draft.

## Commands

```bash
npm install
npm run dev        # local dev at http://localhost:3000
npm run build      # production build, static site written to out/
npm run typecheck  # tsc --noEmit
npm run lint       # next lint
npx serve out      # preview the built static site locally
```

## Deploying to Cloudflare Pages (free)

1. Push this folder to a GitHub repository (e.g. `oblossom-studio`).
2. Cloudflare dashboard → Pages → **Create a new project** → connect the repo.
3. Build settings:
   - Framework preset: **Next.js**
   - Build command: `npm run build`
   - Build output directory: `out`
   - No environment variables needed.
4. Add the `oblossom.xyz` domain under **Custom domains**. A 404 page is included
   (`out/404.html`); Cloudflare maps unknown paths to it automatically.

The output is a fully static export — no Node runtime, no paid plans required.
All sub-routes (`/projects/<slug>`, `/about`, `/contact`, …) resolve to their `.html`
files; verify before launch that CF clean-URL resolution matches (`/about` → `about.html`).

## Things to update before going live

- `src/lib/site.ts` — email, GitHub profile, any copy.
- `src/lib/projects.ts` — project details, tech stacks, status labels.
- Pricing ranges in `src/lib/site.ts` if you change them.

## Design notes

- Typography: Outfit (body) + Playfair Display (display), loaded via `next/font`.
- Palette: warm off-white / copper / sage, light + dark themes (toggle persisted in localStorage).
- Every project has a 16:10 cover image. The four client cases use real screenshots from
  `public/screenshots/`; projects without a product screenshot use AI-generated concept
  artwork from `public/covers/`. Set `coverKind: "concept"` in `src/lib/projects.ts`
  (and the Chinese mirror in `src/lib/i18n.tsx`) to label artwork as a concept cover.
