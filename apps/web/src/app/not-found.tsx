import { Button } from "@repo/ui/components/button";
import Link from "next/link";

import { routes } from "@/shared/routes/routes";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/40 px-6">
      <div className="flex max-w-md flex-col items-center gap-4 rounded-lg border border-border bg-card p-6 text-center">
        <h1 className="font-semibold text-3xl">Page not found</h1>
        <p className="text-muted-foreground">This route is not available in the app shell.</p>
        <Button asChild>
          <Link href={routes.home}>Go home</Link>
        </Button>
      </div>
    </main>
  );
}
