# Personal Website
My personal website to display information about me and projects.

## TODO
- Bilingual (Spanish & English)
- Add more information (bio and projects)
- Change colors, style, and design
- Other stuff

## Documentation
This project is a personal site built with Astro 5, Tailwind CSS 4, TypeScript, and deployed to Cloudflare Pages through Wrangler.

Useful commands:
- `pnpm install`
- `pnpm dev` for local development
- `pnpm build` to generate the production build into `dist/`
- `pnpm preview` to preview the built site
- `pnpm deploy` to deploy `dist/` with Wrangler

Project structure:
- `src/pages/index.astro` is the landing page and is intentionally standalone. It does not use the shared layout, header, or footer.
- `src/layouts/BaseLayout.astro` is used by the internal pages and contains the nav + footer shell.
- `src/pages/about.astro` contains the about page content.
- `src/pages/projects/index.astro` loads project data from the Astro content collection and renders project cards.
- `src/components/projects/ProjectCard.astro` renders each project card and links to `url` first, then `repo` as fallback.
- `src/content/projects/*.yaml` is where projects live. One YAML file per project.
- `public/projects/` is where project media files should go.

Projects content model:
- Each project entry needs `title`, `description`, `media`, `mediaType`, `status`, and `order`.
- At least one of `url` or `repo` is required. This is enforced in `src/content/config.ts`.
- `media` must point to a file inside `public/`, for example `/projects/my-project/preview.mp4`.
- `order` controls display order. Lower numbers appear first.
- Allowed `mediaType` values: `mp4`, `gif`.
- Allowed `status` values: `active`, `wip`, `archived`.

Design / implementation notes:
- The site is currently mostly in Spanish, but some labels and metadata are still in English. If bilingual support gets added later, audit all page copy and SEO text together.
- SEO metadata is centralized in `src/components/shared/SEO.astro`. The default OG image is `/og.png`, which does not exist yet and should be added if social previews matter.
- Fonts are loaded from `@fontsource-variable/geist` and `@fontsource-variable/geist-mono`.
- Shared color and typography tokens live in `src/styles/global.css`.
- The footer, landing page, and layout still contain some old TODO comments even though the current personal info has already been filled in.

Deployment notes:
- `wrangler.toml` is configured with `pages_build_output_dir = "dist"`.
- The deploy script assumes Cloudflare Pages and runs `wrangler pages deploy dist/`.
- Before deploying from a new machine, make sure Wrangler is authenticated.

Git / repo notes:
- Do not track local dependency caches. `.pnpm-store/`, `node_modules/`, `.astro/`, and other local outputs are already ignored.
- The repo previously failed to push because `.pnpm-store/` was committed; if large-file push errors show up again, check generated artifacts first.
