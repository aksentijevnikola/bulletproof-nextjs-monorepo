import type { ReactNode } from "react";

type AppMainProps = {
  children: ReactNode;
};

export function AppMain({ children }: AppMainProps) {
  return (
    <main className="flex-1 p-6 lg:p-8" id="main-content" tabIndex={-1}>
      <div className="mx-auto w-full max-w-5xl">{children}</div>
    </main>
  );
}
