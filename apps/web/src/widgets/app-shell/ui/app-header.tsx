"use client";

import { Button } from "@repo/ui/components/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@repo/ui/components/sheet";
import Link from "next/link";
import { mainNavigation } from "@/shared/config/navigation";
import { siteConfig } from "@/shared/config/site";
import { routes } from "@/shared/routes/routes";
import { useAppShellState } from "../model/app-shell-state";
import { UserMenu } from "./user-menu";

export function AppHeader() {
  const { setSidebarOpen, sidebarOpen } = useAppShellState();

  return (
    <header className="sticky top-0 z-10 border-border border-b bg-background">
      <div className="flex min-h-16 items-center justify-between gap-4 px-6">
        <Link href={routes.dashboard} className="font-semibold">
          {siteConfig.name}
        </Link>
        <div className="hidden lg:block">
          <UserMenu />
        </div>
        <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
          <SheetTrigger asChild>
            <Button
              aria-controls="mobile-navigation"
              aria-expanded={sidebarOpen}
              className="lg:hidden"
              variant="secondary"
            >
              Menu
            </Button>
          </SheetTrigger>
          <SheetContent className="p-0" id="mobile-navigation" side="right">
            <SheetHeader>
              <SheetTitle>Navigation</SheetTitle>
              <SheetDescription>Move between application shell sections.</SheetDescription>
            </SheetHeader>
            <nav aria-label="Mobile navigation" className="grid gap-2 px-4 pb-4">
              {mainNavigation.map((item) => (
                <SheetClose asChild key={item.href}>
                  <Link
                    href={item.href}
                    className="rounded-md px-3 py-2 text-sm transition-colors hover:bg-muted"
                  >
                    {item.label}
                  </Link>
                </SheetClose>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
