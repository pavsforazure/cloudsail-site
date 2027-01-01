# pawantripathi.com

Pawan Tripathi's personal site. Azure Static Web Apps (Free plan) deploys the repo root on every push to `main` (workflow in `.github/workflows`). Domain pawantripathi.com on Cloudflare, DNS only.

## Layout
- Repo root: the built site that is served. Never edit these files by hand; they are overwritten by the build.
- `src/`: the source. Edit here, then run `cd src && python3 deploy.py`, which rebuilds and copies the output to the root.
- `staticwebapp.config.json` hides `/src/*`, `CLAUDE.md` and `README.md` from visitors.

## Source files (src/)
- `index.html`: master single page app (Home, Insights, Lab, About, Contact; hash routing). Blog posts live in the `const posts=[...]` array; `extract.js` pulls them to `posts.json`.
- `build.py`: makes `dist/` with the home page, one page per post under `/blog/<id>/`, sitemap and robots.
- `signals.json`: Signals (news with a take). Fields: date, topic, title, source, url, summary (one line on what happened), take (Pawan's view, optional; without it the card shows "In brief"), linkedin (optional post link). Newest first is handled by the page.
- `theme.js`: monthly colour palette, five palettes cycling by month. Preview with `?theme=`.
- `season.js`: seasonal mascot and effect by Indian season. Preview with `?season=`.
- `honours/`: Hall of Honours corridor page and images. `certs/`: certificate images.
- `garage/`: interactive tools (AI token cost simulator, Inside an AI answer).
- `cv/`: public CV (build.js makes the docx; the PDF is what the site serves).
- `og.py`: draws `og.jpg`, the link preview image.

## Rules
- Style: formal, plain English, no dashes used as punctuation in visible text.
- Check every change on a 360 to 390 px phone and desktop before pushing (no horizontal overflow, no overlap with the header menu).
- Pushing to `main` publishes to the public site: show Pawan what changed and get his yes first.
- Never add a phone number or private details to the site or CV.
