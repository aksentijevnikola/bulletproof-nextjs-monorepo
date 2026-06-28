"use client";

import type { ReactNode } from "react";

import { ServiceWorkerRegistration } from "@/pwa/service-worker/service-worker-registration";
import { QueryProvider } from "@/shared/react-query/query-provider";
import { Toaster } from "@/shared/ui/sonner";
import { ThemeProvider } from "./theme-provider";

type AppProvidersProps = {
  children: ReactNode;
};

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" disableTransitionOnChange enableSystem>
      <QueryProvider>
        <ServiceWorkerRegistration />
        {children}
      </QueryProvider>
      <Toaster closeButton position="bottom-right" richColors />
    </ThemeProvider>
  );
}
