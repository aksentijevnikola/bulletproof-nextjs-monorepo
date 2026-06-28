import { clientEnv } from "@/shared/env/env.client";

export const siteConfig = {
  name: clientEnv.NEXT_PUBLIC_APP_NAME,
  description: "Production-ready Next.js and React application foundation.",
  url: clientEnv.NEXT_PUBLIC_APP_URL,
};
