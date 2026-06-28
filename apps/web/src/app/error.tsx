"use client";

import { Button } from "@repo/ui/components/button";
import { useEffect } from "react";

type ErrorPageProps = {
  error: Error & { digest?: string };
  unstable_retry: () => void;
};

export default function ErrorPage({ error, unstable_retry }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/40 px-6">
      <div className="flex max-w-md flex-col gap-4 rounded-lg border border-border bg-card p-6">
        <h1 className="font-semibold text-2xl">The page failed to load</h1>
        <p className="text-muted-foreground text-sm">
          Please try again. If the problem continues, check the application logs.
        </p>
        <Button onClick={unstable_retry}>Try again</Button>
      </div>
    </main>
  );
}
