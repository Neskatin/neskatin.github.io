# Alexander Wissmann Portfolio Page

Personal portfolio built with [Angular](https://angular.dev), served at **https://alex.wissmann.dev** via GitHub Pages.

## Development

```bash
npm install
npm start          # dev server on http://localhost:4200
npm test           # unit tests (Vitest)
npm run build      # production build -> dist/portfolio/browser
```

## Editing content

All text, links, skills, projects and experience live in
[`src/app/data/portfolio.ts`](src/app/data/portfolio.ts). Replace the `TODO` entries there —
no component changes needed. The "Recently on GitHub" list is fetched live from the GitHub API.

Theme colours are CSS variables at the top of [`src/styles.scss`](src/styles.scss).

## Project structure

```
src/app/
  core/        services (theme, GitHub API)
  data/        portfolio content
  pages/home/  page composing all sections
  sections/    header, hero, about, skills, projects, experience, contact, footer
  shared/      icon component, scroll-reveal directive
public/        static files copied as-is (favicon, CNAME)
```

## Deployment

Every push to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml),
which tests, builds and publishes `dist/portfolio/browser` to GitHub Pages.

One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**, and make sure
the custom domain `alex.wissmann.dev` is set there (the `public/CNAME` file is included in the build too).
