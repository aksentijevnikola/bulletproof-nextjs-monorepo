import type { ReactNode } from "react";

import { AppShellStateProvider } from "../model/app-shell-state";
import { AppHeader } from "./app-header";
import { AppMain } from "./app-main";
import { AppSidebar } from "./app-sidebar";

type AppShellProps = {
  children: ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  return (
    <AppShellStateProvider>
      <div className="min-h-screen bg-background">
        <AppHeader />
        <div className="flex min-h-[calc(100vh-4rem)]">
          <AppSidebar />
          <AppMain>{children}</AppMain>
        </div>
      </div>
    </AppShellStateProvider>
  );
}
