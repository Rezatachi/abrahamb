# Abraham Belayneh

A personal portfolio built with Next.js App Router, TypeScript, and Three.js. The Home, Work, Info, and Contact screens share a responsive navigation rail.

## Run locally

Use Node.js 22 LTS and install locked dependencies with `npm ci`. Run `npm run dev` for development.

## Production

Run `npm run lint` and `npm run build`, then `npm start` to serve the optimized application. The portfolio requires no API keys or database. The canonical origin for social previews is configured in `src/app/layout.tsx`.

Edit biography, work entries, and contact destinations in `src/app/portfolio.ts`. The résumé is served from `public/resume.pdf`.
