# PatuhPDP Landing Page (Next.js)

This project is a marketing site for PatuhPDP, rebuilt on top of the Next.js App Router to unlock better SEO, performance, and deployment tooling. It uses React, TypeScript, and Tailwind CSS v4 for styling, alongside a library of headless UI primitives.

## Getting Started

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser. The app router supports filesystem-based routing:

- `src/app/page.tsx` – landing page
- `src/app/about/page.tsx` – company profile
- `src/app/not-found.tsx` – fallback for unknown routes

## Available Scripts

- `npm run dev` – start the Next.js development server.
- `npm run build` – create an optimized production build.
- `npm run start` – run the production server (after `build`).
- `npm run lint` – lint the project with the Next.js defaults and custom rules.

## Styling & UI

- Tailwind CSS v4 powers global design tokens and utility classes (`src/app/globals.css`).
- Custom UI components live under `src/components/ui` and client-side sections live under `src/components/elements`.
- `next/font/google` loads the primary typography stack without layout shifts, and `next-themes` keeps the design ready for dark-mode extensions.

## Deployment

The project is optimized for static generation. You can deploy it to any platform that supports Next.js (Vercel, Netlify, etc.). Run `npm run build` locally to ensure the application compiles before pushing changes.
