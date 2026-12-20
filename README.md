# Akshat Thakur's portfolio

An Astro portfolio for Akshat Thakur, a software developer and full-stack engineer in
Indore, India. It brings his experience, projects, research, and professional profiles
together in one place.

## Development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # astro check && astro build
```

## Public routes

| Route | Content |
| --- | --- |
| `/` | First screen, three main projects, experience, more projects, about, contact |
| `/about` | Short introduction, with links to writing, listening, pictures and life |
| `/build` | Projects and technical case studies |
| `/resume` | Resume preview and PDF download |
| `/writing` | Research papers and technical writing |
| `/listening` | Current Spotify rotation |
| `/pictures` | Community and event photographs |
| `/life` | Personal interests beyond software |

`/work` redirects to `/build`. The resume goes in `public/resume.pdf`; its links appear once the file is there. After replacing it, run
`npm run resume:preview` on a Mac to update the picture on `/resume`. `/reading` redirects to
`/writing`. Experimental design labs are excluded from the sitemap and marked `noindex`.

## Content

The site is file-backed. Collections live under `src/content/` and are typed in
`src/content.config.ts`:

- `roles/` — professional and community experience.
- `projects/` — project descriptions and case studies shown on `/build`.
- `writing/` — research papers and technical writing shown on `/writing`.
- `reading/` — shelf data retained for design experiments.

`src/data/site.ts` contains the canonical identity, profile links, navigation, playlist,
and gallery metadata. Page metadata lives beside each route, and `src/pages/sitemap.xml.ts`
generates the sitemap from the public routes and content collections.

## The portrait

The hero portrait is a framework-free WebGL effect in `src/components/portrait/`. It
cycles through restyled portraits and reveals the real photo along a soft cursor trail.
The real photo remains underneath as a fallback when WebGL is unavailable. Reduced
motion renders a static frame, and the animation pauses when it scrolls out of view.

Portrait assets live in `public/portrait/`.
