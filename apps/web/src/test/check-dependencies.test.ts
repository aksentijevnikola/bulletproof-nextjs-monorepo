import { expect, test } from "vitest";

import { validateManifest } from "../../../../scripts/check-dependencies";

test("allows exact pinned dependencies", () => {
  expect(
    validateManifest("package.json", {
      dependencies: {
        react: "19.2.7",
        "react-dom": "19.2.7",
        "@repo/ui": "workspace:*",
      },
    }),
  ).toEqual([]);
});

test("rejects ranges and forbidden packages", () => {
  expect(
    validateManifest("package.json", {
      dependencies: {
        axios: "^1.0.0",
      },
    }),
  ).toEqual([
    {
      file: "package.json",
      message: "axios is prohibited by the project baseline.",
    },
    {
      file: "package.json",
      message: "axios@^1.0.0 must use an exact pinned version.",
    },
  ]);
});

test("rejects mismatched React and Query companion versions", () => {
  expect(
    validateManifest("apps/web/package.json", {
      dependencies: {
        "@tanstack/react-query": "5.101.1",
        react: "19.2.7",
        "react-dom": "19.2.6",
      },
      devDependencies: {
        "@tanstack/react-query-devtools": "5.100.0",
      },
    }),
  ).toEqual([
    {
      file: "apps/web/package.json",
      message: "react and react-dom must use the same version.",
    },
    {
      file: "apps/web/package.json",
      message:
        "@tanstack/react-query and @tanstack/react-query-devtools must use the same version.",
    },
  ]);
});
