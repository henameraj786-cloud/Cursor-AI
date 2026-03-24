# AGENTS.md

## Cursor Cloud specific instructions

### Project overview

LuxeBook Dashboard — a premium laptop sales dashboard built with Next.js 14, TypeScript, and Tailwind CSS. It is a **frontend-only** application with all data mocked in `src/lib/data.ts`. No backend, database, or external services are required.

### Available npm scripts

See `package.json` for the full list. Key scripts:

- `npm run dev` — starts the Next.js dev server on port 3000
- `npm run build` — production build (also runs type checking and lint)
- `npm run lint` — runs ESLint via `next lint`

### Running the dev server

```
npm run dev
```

The server starts at `http://localhost:3000`. Hot reloading is enabled by default. No environment variables or `.env` files are required.

### Notes

- The project uses `package-lock.json` (npm). Do not introduce other lockfiles.
- There are no automated tests configured in the repository (no test script in `package.json`). `npm run build` performs TypeScript type-checking and linting as part of the build step.
- All dashboard data is hardcoded in `src/lib/data.ts`; there are no API calls to mock or external services to configure.
