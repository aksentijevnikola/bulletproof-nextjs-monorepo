import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

type AppLayer = "app" | "entities" | "features" | "pwa" | "server" | "shared" | "widgets";

export type ArchitectureViolation = {
  file: string;
  importedPath: string;
  rule: string;
};

export type SourceFile = {
  filePath: string;
  source: string;
};

const importPattern =
  /(?:import|export)\s+(?:type\s+)?(?:[\s\S]*?\s+from\s+)?["']([^"']+)["']/g;
const dynamicImportPattern = /import\s*\(\s*["']([^"']+)["']\s*\)/g;
const sourceExtensions = new Set([".ts", ".tsx"]);
const appLayers = new Set<AppLayer>([
  "app",
  "entities",
  "features",
  "pwa",
  "server",
  "shared",
  "widgets",
]);

function normalizePath(filePath: string) {
  return filePath.replaceAll("\\", "/");
}

function extractImports(source: string) {
  const imports = new Set<string>();

  for (const pattern of [importPattern, dynamicImportPattern]) {
    pattern.lastIndex = 0;
    let match = pattern.exec(source);

    while (match) {
      const importedPath = match[1];
      if (importedPath) {
        imports.add(importedPath);
      }
      match = pattern.exec(source);
    }
  }

  return [...imports];
}

function isIgnoredSource(filePath: string) {
  const normalized = normalizePath(filePath);
  return (
    normalized.includes(".test.") ||
    normalized.includes("/test/") ||
    normalized.includes("/e2e/")
  );
}

function getAppLayer(filePath: string, appSourceRoot: string): AppLayer | undefined {
  const relativePath = normalizePath(path.relative(appSourceRoot, filePath));
  const [topLevelDirectory] = relativePath.split("/");

  return appLayers.has(topLevelDirectory as AppLayer)
    ? (topLevelDirectory as AppLayer)
    : undefined;
}

function getModuleScope(filePath: string, appSourceRoot: string) {
  const relativePath = normalizePath(path.relative(appSourceRoot, filePath));
  return relativePath.split("/")[1];
}

function isClientModule(source: string) {
  return /^\s*["']use client["'];?/u.test(source);
}

function targetFromAppAlias(importedPath: string): AppLayer | undefined {
  if (!importedPath.startsWith("@/")) {
    return undefined;
  }

  const [layer] = importedPath.slice(2).split("/");
  return appLayers.has(layer as AppLayer) ? (layer as AppLayer) : undefined;
}

function isAllowedAppImport({
  importedPath,
  sourceFile,
  sourceLayer,
  targetLayer,
  appSourceRoot,
}: {
  importedPath: string;
  sourceFile: SourceFile;
  sourceLayer?: AppLayer;
  targetLayer: AppLayer;
  appSourceRoot: string;
}) {
  if (!sourceLayer) {
    return true;
  }

  if (sourceLayer === "app") {
    return true;
  }

  if (sourceLayer === "widgets") {
    return ["features", "entities", "shared"].includes(targetLayer);
  }

  if (sourceLayer === "features") {
    if (targetLayer === "features") {
      const sourceScope = getModuleScope(sourceFile.filePath, appSourceRoot);
      return (
        importedPath === `@/features/${sourceScope}` ||
        importedPath.startsWith(`@/features/${sourceScope}/`)
      );
    }

    return ["entities", "shared"].includes(targetLayer);
  }

  if (sourceLayer === "entities") {
    if (targetLayer === "entities") {
      const sourceScope = getModuleScope(sourceFile.filePath, appSourceRoot);
      return (
        importedPath === `@/entities/${sourceScope}` ||
        importedPath.startsWith(`@/entities/${sourceScope}/`)
      );
    }

    return targetLayer === "shared";
  }

  if (sourceLayer === "shared") {
    return targetLayer === "shared" || targetLayer === "pwa";
  }

  if (sourceLayer === "server") {
    return ["entities", "shared", "server"].includes(targetLayer);
  }

  if (sourceLayer === "pwa") {
    return targetLayer === "shared" || targetLayer === "pwa";
  }

  return true;
}

export function analyzeArchitecture(files: SourceFile[], rootDirectory: string) {
  const violations: ArchitectureViolation[] = [];
  const appSourceRoot = path.join(rootDirectory, "apps", "web", "src");
  const uiPackageRoot = path.join(rootDirectory, "packages", "ui", "src");

  for (const file of files) {
    if (isIgnoredSource(file.filePath)) {
      continue;
    }

    const normalizedFile = normalizePath(file.filePath);
    const inUiPackage = normalizedFile.startsWith(normalizePath(uiPackageRoot));
    const inApp = normalizedFile.startsWith(normalizePath(appSourceRoot));
    const sourceLayer = inApp ? getAppLayer(file.filePath, appSourceRoot) : undefined;

    for (const importedPath of extractImports(file.source)) {
      if (inUiPackage && (importedPath.startsWith("@/") || importedPath.includes("apps/web"))) {
        violations.push({
          file: file.filePath,
          importedPath,
          rule: "packages/ui must not import from apps/web.",
        });
      }

      if (isClientModule(file.source) && importedPath.startsWith("@/server")) {
        violations.push({
          file: file.filePath,
          importedPath,
          rule: "Client modules cannot import server modules.",
        });
      }

      const targetLayer = targetFromAppAlias(importedPath);
      if (!targetLayer) {
        continue;
      }

      if (
        !isAllowedAppImport({
          importedPath,
          sourceFile: file,
          sourceLayer,
          targetLayer,
          appSourceRoot,
        })
      ) {
        violations.push({
          file: file.filePath,
          importedPath,
          rule: `${sourceLayer ?? "unknown"} cannot import ${targetLayer}.`,
        });
      }
    }
  }

  return violations;
}

async function collectSourceFiles(directory: string): Promise<SourceFile[]> {
  const entries = await readdir(directory, { withFileTypes: true }).catch(() => []);
  const files = await Promise.all(
    entries.map(async (entry): Promise<SourceFile[]> => {
      const entryPath = path.join(directory, entry.name);

      if (entry.isDirectory()) {
        return collectSourceFiles(entryPath);
      }

      if (!sourceExtensions.has(path.extname(entry.name))) {
        return [];
      }

      return [
        {
          filePath: entryPath,
          source: await readFile(entryPath, "utf8"),
        },
      ];
    }),
  );

  return files.flat();
}

export async function checkArchitecture(rootDirectory = process.cwd()) {
  const files = await Promise.all([
    collectSourceFiles(path.join(rootDirectory, "apps", "web", "src")),
    collectSourceFiles(path.join(rootDirectory, "packages", "ui", "src")),
  ]);

  return analyzeArchitecture(files.flat(), rootDirectory);
}

async function main() {
  const violations = await checkArchitecture();

  if (violations.length === 0) {
    console.log("Architecture check passed.");
    return;
  }

  for (const violation of violations) {
    console.error(
      `${path.relative(process.cwd(), violation.file)}: ${violation.rule} Import: ${
        violation.importedPath
      }`,
    );
  }

  process.exitCode = 1;
}

const entryPath = process.argv[1] ? path.resolve(process.argv[1]) : undefined;
if (entryPath === fileURLToPath(import.meta.url)) {
  void main();
}
