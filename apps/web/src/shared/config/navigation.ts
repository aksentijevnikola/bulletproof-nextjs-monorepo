import type { Route } from "next";

import { routes } from "@/shared/routes/routes";

export type NavigationItem = {
  href: Route;
  label: string;
  description: string;
};

export const mainNavigation = [
  {
    href: routes.dashboard,
    label: "Dashboard",
    description: "Operational overview and server-state examples.",
  },
  {
    href: routes.settings,
    label: "Settings",
    description: "Application and account preferences.",
  },
] satisfies NavigationItem[];
