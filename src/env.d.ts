/// <reference types="vite/client" />

interface ImportMetaEnv {
  // Set in `.env.local` as `VITE_NEON_REALTIME_URL=$NEON_REALTIME_URL`.
  // Vite inlines it into both the browser and the server build.
  readonly VITE_NEON_REALTIME_URL?: string;
  // The Sentry project's DSN. Without it, errors aren't reported.
  readonly VITE_SENTRY_DSN?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
