# Sabbir Khan Portfolio

Production-ready personal portfolio built with Next.js App Router, React, TypeScript, and Tailwind CSS.

## Routes

- `/`
- `/work`
- `/terms-of-service`
- `/privacy-policy`
- `/robots.txt`
- `/sitemap.xml`

The `/blog` route is intentionally not included.

## Development

```bash
npm install
npm run dev
```

## Production

```bash
npm run typecheck
npm run build
npm run start
```

## Environment

Set `NEXT_PUBLIC_SITE_URL` to the production website URL. See `.env.example`.

## Vercel

Import the repository into Vercel. Use the default Next.js build settings and add `NEXT_PUBLIC_SITE_URL` in the project environment variables.
