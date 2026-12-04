# Brian Kariu's Personal Site

Personal portfolio website built with Astro, served at https://www.brian-kariu.me/. The blog at `/blog/` lives in a separate private Quartz repository and is served on this domain through a Vercel rewrite (see [Blog](#blog)).

## Features

- **Portfolio**: Experience, featured projects, latest writing and contact, at `/`
- **Blog**: published from a separate Quartz repository and served at `/blog/`
- **Dark Mode**: Theme switching with system preference detection
- **Performance**: Optimized with Vercel Analytics and Speed Insights
- **Responsive Design**: TailwindCSS-based styling with mobile-first approach
- **Type-Safe**: Strict TypeScript with Zod schema validation for content
- **SEO Optimized**: Sitemap generation, RSS feed, and proper meta tags

## Tech Stack

- **Framework**: [Astro](https://astro.build) with React integration
- **Styling**: TailwindCSS with custom theme
- **Content**: MDX with content collections
- **UI Components**: Radix UI, Framer Motion
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js (see `.nvmrc` for version)
- pnpm package manager

### Installation

Clone the repository:

```bash
git clone git@github.com:Brian-Kariu/blog.git
cd blog
```

Install dependencies:

```bash
pnpm install
```

### Development

Start the development server:

```bash
pnpm dev
```

The site will be available at `http://localhost:4321`

### Building

Build for production:

```bash
pnpm build
```

Preview the production build:

```bash
pnpm preview
```

## Project Structure

```
├── src/
│   ├── components/       # Astro and React components
│   │   ├── blog/        # Blog-specific components
│   │   └── portfolio/   # Portfolio-specific components
│   ├── content/         # Content collections
│   │   ├── blog/        # Blog posts (MDX)
│   │   └── projects/    # Portfolio projects
│   ├── data/            # Configuration files
│   ├── layouts/         # Page layouts
│   ├── pages/           # Route pages
│   ├── styles/          # Global styles
│   └── utils/           # Utility functions
├── public/              # Static assets
└── astro.config.mjs     # Astro configuration
```

## Blog

The blog is a [Quartz](https://quartz.jzhao.xyz/) site in a separate private repository (`Brian-Kariu/blog`), written in Obsidian. Only notes with `publish: true` in their frontmatter are published. Every push to that repository's `main` branch deploys it to its own Vercel project, and `vercel.json` in this repository forwards `/blog/*` to that deployment, so the blog appears at https://www.brian-kariu.me/blog/ without any build step here.

- The portfolio's Writing section reads the blog's RSS feed (`/blog/index.xml`) in the browser, so new posts appear without redeploying this site.
- Link to the blog as `/blog/` with the trailing slash. Quartz uses relative links, which only resolve correctly from `/blog/`.

### Old Astro blog (disabled)

The previous Astro blog has been turned off but not deleted. Its pages are in `src/pages/_blog/` and `src/pages/_rss.xml.ts`; Astro ignores files and folders that start with `_`. The posts, components and layouts are still in `src/content/blog/`, `src/components/blog/` and `src/layouts/`. To turn it back on, rename those two paths back (`_blog` → `blog`, `_rss.xml.ts` → `rss.xml.ts`) and remove the `/blog/:path*` rewrite from `vercel.json`. The TinaCMS editor and the Pagefind search index are available as `pnpm dev:tina` and `pnpm search:index`.

## Content Management

### Projects

Add projects in `src/data/data.json` with:

```yaml
---
title: 'Project Name'
category: 'Category'
description: 'Project description'
tags: ['tag1', 'tag2']
experience: [{ 'company': 'company name', 'role': 'engineer' }]
link: 'https://project-url.com'
repo: 'https://github.com/user/repo'
inProgress: false
---
```

## Configuration

Site settings can be modified in `src/data/site.config.ts`:

- Site metadata (title, description, author)
- Language and locale settings
- Pagination size
- Social sharing messages

## Code Quality

Lint code:

```bash
pnpm lint
```

Format code:

```bash
pnpm format
```

Check formatting:

```bash
pnpm format:check
```

## Recommended VS Code Extensions

- Astro
- Tailwind CSS IntelliSense
- Prettier
- ESLint

## License

GPL-3.0-only

## Author

**Brian Kariu**

- GitHub: [@Brian-Kariu](https://github.com/Brian-Kariu)
- Website: [brian-kariu.github.io](https://Brian-Kariu.github.io)
