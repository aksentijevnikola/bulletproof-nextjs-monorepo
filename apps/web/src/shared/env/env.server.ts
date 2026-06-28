import "server-only";

import { serverEnvSchema } from "@/shared/env/env.schemas";

export const serverEnv = serverEnvSchema.parse({
  NODE_ENV: process.env.NODE_ENV,
  API_BASE_URL: process.env.API_BASE_URL,
  AUTH_SECRET: process.env.AUTH_SECRET,
});
