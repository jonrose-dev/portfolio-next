# jonrose.dev

My personal site. A single page built with Next.js and exported as static files to Firebase Hosting.

## Stack

- [Next.js 16](https://nextjs.org/) (app router, Turbopack, static export) with React 19 and the React Compiler
- TypeScript 7
- Tailwind CSS 4
- Oxlint for linting, Prettier for formatting
- Firebase Hosting, deployed by GitHub Actions

## Getting started

Requires Node 24 (see `.nvmrc`) and pnpm 10 (pinned in `package.json` under `packageManager`).

```sh
nvm use
pnpm install
pnpm dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command             | What it does                                       |
| ------------------- | -------------------------------------------------- |
| `pnpm dev`          | Start the dev server                               |
| `pnpm build`        | Type check and write the static site to `out/`     |
| `pnpm lint`         | Lint with Oxlint                                   |
| `pnpm format`       | Format everything with Prettier                    |
| `pnpm format:check` | Check formatting without changing files            |
| `pnpm deploy`       | Build and deploy from your machine (see Deploying) |

## Project layout

- `app/` holds the page (`page.tsx`), the root layout and metadata (`layout.tsx`), the link preview image, `robots.ts` and `sitemap.ts`.
- `components/` holds the terminal intro, the cat that appears when you stop moving the mouse, the git log timeline, and the shared `Text` and `Image` components.
- `styles/globals.css` holds the Tailwind import, the theme (colors, fonts, shadows, animations) and base styles.
- `public/` holds images and `resume.pdf`, served as is.

## Deploying

Every push to `main` deploys to the live site. The [deploy workflow](.github/workflows/deploy.yml) installs dependencies, lints, builds, and deploys `out/` to the `jonrosedev` Firebase project. A failed lint or build stops the deploy. You can also rerun it from the Actions tab.

The workflow authenticates with a service account stored in the `FIREBASE_SERVICE_ACCOUNT_JONROSEDEV` repository secret. It was created with `firebase init hosting:github`; rerun that command to replace it.

To deploy from your machine instead, log in once with `pnpm exec firebase login`, then run `pnpm deploy`.

## Hosting config

`firebase.json` sets the response headers:

- A Content Security Policy that only allows this domain. Inline scripts and styles are allowed because Next's static export uses inline scripts for page data. If you add anything loaded from another domain, such as analytics or fonts, add that domain to the policy.
- Long-term caching only for `/_next/static/`, whose filenames change with their contents. Images and the PDF are cached for a day, since replacing them keeps the same filename.
