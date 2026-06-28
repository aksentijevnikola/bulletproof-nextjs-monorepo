import Link from "next/link";

import { mainNavigation } from "@/shared/config/navigation";

export function AppSidebar() {
  return (
    <aside className="hidden w-64 border-border border-r bg-muted/40 p-6 lg:block">
      <nav aria-label="Main navigation" className="flex flex-col gap-2">
        {mainNavigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="block rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent"
          >
            <span className="font-medium">{item.label}</span>
            <span className="mt-1 block text-muted-foreground text-xs">{item.description}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}
