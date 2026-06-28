"use client";

import { createContext, type ReactNode, useContext, useMemo, useState } from "react";

type AppShellStateContextValue = {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
};

const AppShellStateContext = createContext<AppShellStateContextValue | undefined>(undefined);

type AppShellStateProviderProps = {
  children: ReactNode;
};

export function AppShellStateProvider({ children }: AppShellStateProviderProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const value = useMemo(() => ({ sidebarOpen, setSidebarOpen }), [sidebarOpen]);

  return <AppShellStateContext.Provider value={value}>{children}</AppShellStateContext.Provider>;
}

export function useAppShellState() {
  const context = useContext(AppShellStateContext);

  if (!context) {
    throw new Error("useAppShellState must be used within AppShellStateProvider.");
  }

  return context;
}
