# Jeevan Jose · Portfolio

A light portfolio built with Next.js App Router, TypeScript, Tailwind CSS, and GSAP. The homepage introduces Jeevan’s full stack work and background, with dedicated routes for the work index, three case studies, and About.

## Run locally

Use Node.js 22.13 or newer and pnpm 11. The exact pnpm version is in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [the local preview](http://localhost:3000). For a local release check, stop the development server on port 3000 and run

```sh
PORTFOLIO_URL=http://localhost:3000 pnpm check
pnpm start
```

Run `pnpm smoke http://localhost:3000` in a second terminal. The first command runs lint, type checking, formatting checks and the production build. The smoke test checks the running site. Rebuild on the host with the production URL before going live.

## Update the content

| Item                         | Where to change it                                                                                                                                                                            | Suggested asset                                                                                                              |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Portrait                     | Add a file under `public/images/personal/` and set `portrait` in [site.config.ts](src/config/site.config.ts).                                                                                 | A genuine portrait at least 1,200 × 1,500 px, WebP or JPEG. Keep the subject near the center to allow for cropping.          |
| Personal photos and drawings | Set the `src`, `alt`, and `caption` for each entry in `personalPhotos` in [site.config.ts](src/config/site.config.ts).                                                                        | A photo or scan around 1,200 px on its longest side.                                                                         |
| Project covers               | Add approved media under `public/images/projects/<slug>/` and set `media.cover` in [projects.ts](src/features/projects/data/projects.ts).                                                     | A 1,600 × 900 px WebP or PNG. Keep important content clear of the edges.                                                     |
| Project screenshots          | Add entries to `media.screenshots` for each project in [projects.ts](src/features/projects/data/projects.ts). Include the actual `width` and `height`, plus alt text and an optional caption. | Desktop captures around 1,600 px wide. Include a native-aspect mobile browser capture when helpful, especially for ForumIAS. |
| Project recordings           | Place recordings in `public/videos/` and set `media.recording` with a `src` and `caption`. An optional `poster` and English WebVTT `captionsSrc` are supported.                               | A short, compressed MP4. Supply a caption track for dialogue or meaningful sounds.                                           |
| Resume                       | Add the actual PDF under `public/documents/` and set `resumeUrl` in [site.config.ts](src/config/site.config.ts).                                                                              | An accessible PDF with selectable text.                                                                                      |
| Git URL                      | Set `gitUrl` in [site.config.ts](src/config/site.config.ts).                                                                                                                                  | The complete URL of the real profile or repository.                                                                          |
| Domain                       | Set `PORTFOLIO_URL` to the real HTTPS origin in your Vercel environment or local `.env.local`. See [the environment template](.env.example).                                                  | An origin including `https://`, without a page path.                                                                         |

Paths to local assets start at `public` without including it. For example, `public/images/personal/portrait.webp` is configured as `/images/personal/portrait.webp`. Add descriptive alt text for informative images. Review project media for customer details, addresses and other sensitive information before adding it.

The three projects and Beyond work use monochrome illustrations. Adding a cover replaces the illustration on the homepage, Work page and respective case study. The homepage portrait, résumé and GitHub profile are already connected.

The downloadable résumé contains a phone number and a portfolio link to `https://www.jeevanjose.com`. Confirm the link matches the final domain. The PDF is public to anyone with the link, even though the site requests that search engines exclude the PDF from results.

## Deploy

1. Deploy the project root with the Next.js preset, or use a Node.js host with `pnpm install --frozen-lockfile`, `pnpm build` and `pnpm start`. The host must run Next.js for image optimisation and response headers.
2. Set `PORTFOLIO_URL` in the production environment to the final HTTPS origin before building. On Vercel production builds the code falls back to `VERCEL_PROJECT_PRODUCTION_URL` when available. Explicitly set `PORTFOLIO_URL` for a custom domain. Rebuild after changes.
3. Without a domain, or on a Vercel preview, the site requests no indexing. Production builds with an origin generate canonical URLs, a sitemap and social preview metadata.
4. After publishing, run `pnpm smoke https://your-domain.example` with your public origin, then check the email, LinkedIn and GitHub destinations.

## Source layout

- `src/app/` contains route composition, static case-study routing, metadata endpoints and the share image.
- `src/features/` contains the independent homepage, profile, work, experience, education, capabilities and contact sections.
- `src/config/` contains replaceable content, navigation and SEO metadata.
- `src/shared/` contains the site layout, keyboard-accessible mobile navigation and scoped animation.
- `src/styles/` contains design tokens, layout and section styles.
- `src/app/fonts/` contains self-hosted Latin subsets and their SIL Open Font Licenses. TikTok Sans and IBM Plex Mono load through `next/font`.
