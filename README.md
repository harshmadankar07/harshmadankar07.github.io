# Harsh Madankar — Portfolio

A single-page portfolio built with Angular (standalone components), styled as a
browser-DevTools-inspired inspector: tabs for sections, a network-waterfall timeline
for experience, a computed-styles panel for skills, and a Lighthouse-style audit
panel mapping real performance work to scores.

## Run locally

```bash
npm install
npm start
```

Visit `http://localhost:4200`.

## Deploy to GitHub Pages (free)

### Option A — GitHub Actions (recommended, fully automatic)

1. Create a new **public** GitHub repo, e.g. `portfolio`.
2. Push this project to it:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git push -u origin main
   ```
3. Open `.github/workflows/deploy.yml` and replace `<your-repo-name>` in the
   `--base-href` line with your actual repo name (e.g. `/portfolio/`).
   Commit and push that change.
4. In your GitHub repo: **Settings → Pages → Source → GitHub Actions**.
5. Push to `main` (or re-run the workflow from the **Actions** tab). Your site will
   be live at:
   ```
   https://<your-username>.github.io/<your-repo-name>/
   ```

### Option B — `angular-cli-ghpages` (one command, no workflow file)

```bash
npm install -g angular-cli-ghpages
ng build --base-href "/<your-repo-name>/"
npx angular-cli-ghpages --dir=dist/portfolio/browser
```

Then in **Settings → Pages**, set the source branch to `gh-pages`.

## Editing your content

All real content lives in each component's `.ts` file (not the HTML), so it's easy
to update without touching markup:

- `src/app/components/hero/hero.component.ts` — name, tagline, focus areas
- `src/app/components/experience/experience.component.ts` — roles & bullets
- `src/app/components/projects/projects.component.ts` — projects
- `src/app/components/skills/skills.component.ts` — skill groups
- `src/app/components/audit/audit.component.ts` — the score panel
- `src/app/components/education/education.component.ts` — education & certifications
- `src/app/components/contact/contact.component.ts` — email, phone, links

## Tech

Angular 18 (standalone components, no router needed — single scrolling page),
SCSS, Space Grotesk / Inter / JetBrains Mono.
