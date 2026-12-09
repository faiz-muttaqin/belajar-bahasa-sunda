# AGENTS.md: Belajar Bahasa Sunda

Personal Sundanese learning site for Indonesian speakers. Goal: understand everyday conversation and reply.

## Stack (same as ../belajar-bahasa-arab)

- SvelteKit 3 + Svelte 5 runes + TypeScript strict + `adapter-static` + Bun + Vite 8 + Tailwind v4 + selected shadcn-svelte components.
- Root `+layout.ts`: `prerender = true`, `trailingSlash = 'always'`. Every page must prerender to readable static HTML.
- No `svelte.config.js`; use `#lib` imports with explicit `.js` extensions; `$app/state`, not `$app/stores`.
- No runtime server, database or auth. `+page.server.ts` and `+server.ts` run only at build time (every route is prerendered). Settings in `localStorage` only.
- Pages get their content from `load` in `+page.server.ts` (helpers in `src/lib/server/`). Do not import `#lib/content/index.js` or whole content files into components or `+page.svelte`: that ships all content to the browser. Client-side data needs (search, review) use prerendered JSON endpoints. Check page JavaScript with `bun run build && node scripts/ukur-js.mjs`.
- UI shell (layout, theme, ui components) is copied from the Arabic project. Keep it in sync by hand when useful; do not import across repos.

## Deployment

- Pushing to `main` publishes: a timer on the VPS builds the new commit within five minutes and serves it at https://belajar-bahasa-sunda.faizmuttaqin.com (details in `deploy/README.md`). Run the checks below before pushing. Changes under `deploy/` take effect only after reinstalling them on the server.

## Content

- Current plan and task tracker: `docs/plans/rencana.md`. Remaining work runs as narrow tasks in sub sessions with briefs in `docs/plans/tugas/` (no multi-agent workflows). Dictionary sources and how to import them: `docs/research/kamus-sumber.md`.

- Local study material (curriculum PDFs, textbook text) lives in the gitignored `data-local/`; build it with `python3 scripts/siapkan-bahan.py`. Inventory and unprocessed items: `docs/research/bahan-lokal.md`. Never commit it: the repo is public.
- Content lives in `src/lib/content/*.ts` and follows `types.ts`. Every item cites ids from `sources.ts`; `content.spec.ts` enforces this.
- Material comes from internet research, not a teacher. Never invent a word or meaning without a source; where sources disagree or a gloss is from general knowledge, say so in `note`. Record research in `docs/research/`.
- Mark Sundanese words and phrases inside the prose fields `explanation`, `note`, `pitfalls`, `why` and `function` with `*kata*` (a span holds no `*` or line break; do not mark source names, level labels such as loma and lemes, or affix notation). Render those fields with `Penjelasan`, `Catatan` or `TeksCampur`, which show each span as `Su` (`lang="su"`). Strip the markers with `tanpaPenanda` only where the text is really plain (search matching, attributes, meta); keep them in data that a component renders, such as the vocabulary search and review JSON. `penanda.spec.ts` and `penanda.e2e.ts` check pairing and that no `*` is visible.
- Spelling: use é (e taling) and eu as in standard Sundanese orthography. Mark speech level (loma, lemes, kasar) on vocabulary and dialogues.
- Indonesian UI text, no em dashes.

## Checks

`bun run check`, `bun run lint`, `bun run test:unit`, `bun run build`, `bun run test:e2e` (needs `bun run browsers:install`). `bun run verify` runs all. After UI changes also run `bun run build && bun run cek:tampilan` (every page on phone and desktop, light and dark; must report 0 problems).
