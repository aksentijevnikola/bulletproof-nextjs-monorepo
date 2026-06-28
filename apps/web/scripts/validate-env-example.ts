import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { clientEnvSchema, serverEnvSchema } from "../src/shared/env/env.schemas";

function readExampleEnv() {
  const envPath = resolve(process.cwd(), ".env.example");
  const contents = readFileSync(envPath, "utf8");

  return Object.fromEntries(
    contents
      .split(/\r?\n/)
      .filter((line) => line.trim() && !line.trim().startsWith("#"))
      .map((line) => {
        const [key, ...valueParts] = line.split("=");
        const value = valueParts.join("=").replace(/^"|"$/g, "");

        return [key, value];
      }),
  );
}

const exampleEnv = readExampleEnv();

serverEnvSchema.parse({
  NODE_ENV: "development",
  API_BASE_URL: exampleEnv.API_BASE_URL,
  AUTH_SECRET: exampleEnv.AUTH_SECRET,
});

clientEnvSchema.parse({
  NEXT_PUBLIC_APP_NAME: exampleEnv.NEXT_PUBLIC_APP_NAME,
  NEXT_PUBLIC_APP_URL: exampleEnv.NEXT_PUBLIC_APP_URL,
  NEXT_PUBLIC_API_BASE_URL: exampleEnv.NEXT_PUBLIC_API_BASE_URL,
});
