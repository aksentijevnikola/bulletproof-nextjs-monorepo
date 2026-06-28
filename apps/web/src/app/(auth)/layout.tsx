import type { ReactNode } from "react";

type AuthLayoutProps = {
  children: ReactNode;
};

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <main className="min-h-screen bg-muted/40" id="main-content" tabIndex={-1}>
      {children}
    </main>
  );
}
