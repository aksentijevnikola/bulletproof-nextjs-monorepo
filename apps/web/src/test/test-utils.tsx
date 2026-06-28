import { type RenderOptions, render } from "@testing-library/react";
import type { ReactElement } from "react";

import { AppProviders } from "@/shared/providers/app-providers";

export function renderWithProviders(ui: ReactElement, options?: Omit<RenderOptions, "wrapper">) {
  return render(ui, {
    wrapper: AppProviders,
    ...options,
  });
}
