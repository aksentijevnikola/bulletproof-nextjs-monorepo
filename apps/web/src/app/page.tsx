import { Button } from "@repo/ui/components/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@repo/ui/components/card";
import Link from "next/link";
import { routes } from "@/shared/routes/routes";

export default function Home() {
  return (
    <main className="min-h-screen bg-muted/40" id="main-content" tabIndex={-1}>
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center gap-8 px-6 py-10">
        <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <p className="font-medium text-muted-foreground text-sm">
                Next.js App Router foundation
              </p>
              <h1 className="max-w-3xl font-semibold text-4xl tracking-normal sm:text-5xl">
                bulletproof-nextjs-monorepo
              </h1>
              <p className="max-w-2xl text-lg text-muted-foreground">
                A production-ready monorepo starter with strict TypeScript, Biome, Tailwind CSS,
                React Query, Zod validation, test coverage, and Codex project setup.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild>
                <Link href={routes.dashboard}>Open dashboard</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href={routes.login}>Sign in</Link>
              </Button>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Starter contract</CardTitle>
              <CardDescription>Defaults that keep future product work predictable.</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="flex flex-col gap-3 text-sm">
                <li>Server Components by default, Client Components at the edge.</li>
                <li>Fetch-based API helpers with Zod response validation.</li>
                <li>React Query for client-side server state.</li>
                <li>Context API reserved for low-frequency app state.</li>
              </ul>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
}
