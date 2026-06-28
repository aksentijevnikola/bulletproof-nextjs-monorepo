import { clientEnvSchema, serverEnvSchema } from "../src/shared/env/env.schemas";

serverEnvSchema.parse({
  NODE_ENV: process.env.NODE_ENV ?? "development",
  API_BASE_URL: process.env.API_BASE_URL,
  AUTH_SECRET: process.env.AUTH_SECRET,
});

clientEnvSchema.parse({
  NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME,
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
});
