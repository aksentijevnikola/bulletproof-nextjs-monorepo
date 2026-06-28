import { Button } from "@repo/ui/components/button";
import type { Metadata } from "next";
import Link from "next/link";

import { routes } from "@/shared/routes/routes";
import "./globals.css";

export const metadata: Metadata = {
  title: "Not Found",
  description: "The requested page does not exist.",
};

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body>
        <main className="flex min-h-screen items-center justify-center px-6">
          <div className="flex max-w-md flex-col items-center gap-4 text-center">
            <h1 className="font-semibold text-3xl">Page not found</h1>
            <p>The route you requested does not exist.</p>
            <Button asChild>
              <Link href={routes.home}>Go home</Link>
            </Button>
          </div>
        </main>
      </body>
    </html>
  );
}
