import path from "node:path";
import { expect, test } from "vitest";

import { analyzeArchitecture, type SourceFile } from "../../../../scripts/check-architecture";

const rootDirectory = path.resolve("..", "..");

function file(filePath: string, source: string): SourceFile {
  return {
    filePath: path.join(rootDirectory, filePath),
    source,
  };
}

test("allows documented app layer imports", () => {
  const violations = analyzeArchitecture(
    [
      file(
        "apps/web/src/features/users/components/user-list.tsx",
        'import { UserCard } from "@/entities/user"; import { fetchClient } from "@/shared/api";',
      ),
      file("packages/ui/src/components/button.tsx", 'import { cn } from "../lib/utils";'),
    ],
    rootDirectory,
  );

  expect(violations).toEqual([]);
});

test("rejects package-to-app imports", () => {
  const violations = analyzeArchitecture(
    [file("packages/ui/src/components/button.tsx", 'import { routes } from "@/shared/routes";')],
    rootDirectory,
  );

  expect(violations).toEqual([
    expect.objectContaining({
      importedPath: "@/shared/routes",
      rule: "packages/ui must not import from apps/web.",
    }),
  ]);
});

test("rejects client imports from server modules", () => {
  const violations = analyzeArchitecture(
    [
      file(
        "apps/web/src/features/users/components/user-list.tsx",
        '"use client"; import { getUsers } from "@/server/services/users.service";',
      ),
    ],
    rootDirectory,
  );

  expect(violations).toEqual([
    expect.objectContaining({
      importedPath: "@/server/services/users.service",
      rule: "Client modules cannot import server modules.",
    }),
    expect.objectContaining({
      importedPath: "@/server/services/users.service",
      rule: "features cannot import server.",
    }),
  ]);
});
