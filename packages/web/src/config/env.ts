import { z } from 'zod';

const envSchema = z.object({
  // Optional: falls back to the `/api` same-origin proxy (lib/api/constants.ts).
  // An empty string (e.g. unset Docker build ARG) counts as unset.
  VITE_API_BASE_URL: z
    .string()
    .min(1)
    .optional()
    .or(z.literal(''))
    .transform((v) => (v ? v : undefined)),
});

export const env = envSchema.parse(import.meta.env);
