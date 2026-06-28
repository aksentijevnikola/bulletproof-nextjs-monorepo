import type { Metadata } from "next";
import { AppProviders } from "@/shared/providers/app-providers";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "bulletproof-nextjs-monorepo",
    template: "%s | bulletproof-nextjs-monorepo",
  },
  description: "A production-ready monorepo Next.js and React application shell.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <nav aria-label="Skip links">
          <a className="skip-link" href="#main-content">
            Skip to main content
          </a>
        </nav>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
