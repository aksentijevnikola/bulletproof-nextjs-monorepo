import { access, readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

type PackageManifest = {
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
};

export type DependencyViolation = {
  file: string;
  message: string;
};

const forbiddenPackages = new Set([
  "axios",
  "eslint",
  "prettier",
  "jotai",
  "next-pwa",
  "recoil",
  "redux",
  "zustand",
]);

const forbiddenPackagePrefixes = ["@nx/", "@reduxjs/"];

function hasPrereleaseIdentifier(version: string) {
  const normalizedVersion = version.replace(/^[~^<>=\s]*/u, "");
  return /^\d+\.\d+\.\d+-[0-9A-Za-z]/u.test(normalizedVersion);
}

function isExactAllowedVersion(version: string) {
  return version === "workspace:*" || /^\d+\.\d+\.\d+$/u.test(version);
}

export function validateManifest(file: string, manifest: PackageManifest) {
  const violations: DependencyViolation[] = [];
  const dependencyGroups = [
    manifest.dependencies ?? {},
    manifest.devDependencies ?? {},
    manifest.peerDependencies ?? {},
  ];
  const dependencies = Object.assign({}, ...dependencyGroups) as Record<string, string>;

  for (const [packageName, version] of Object.entries(dependencies)) {
    if (
      forbiddenPackages.has(packageName) ||
      forbiddenPackagePrefixes.some((prefix) => packageName.startsWith(prefix))
    ) {
      violations.push({
        file,
        message: `${packageName} is prohibited by the project baseline.`,
      });
    }

    if (!isExactAllowedVersion(version)) {
      violations.push({
        file,
        message: `${packageName}@${version} must use an exact pinned version.`,
      });
    }

    if (hasPrereleaseIdentifier(version)) {
      violations.push({
        file,
        message: `${packageName}@${version} is a prerelease dependency.`,
      });
    }
  }

  const reactVersion = manifest.dependencies?.react ?? manifest.devDependencies?.react;
  const reactDomVersion =
    manifest.dependencies?.["react-dom"] ?? manifest.devDependencies?.["react-dom"];
  if (reactVersion && reactDomVersion && reactVersion !== reactDomVersion) {
    violations.push({
      file,
      message: "react and react-dom must use the same version.",
    });
  }

  const queryVersion = manifest.dependencies?.["@tanstack/react-query"];
  const devtoolsVersion = manifest.devDependencies?.["@tanstack/react-query-devtools"];
  if (queryVersion && devtoolsVersion && queryVersion !== devtoolsVersion) {
    violations.push({
      file,
      message: "@tanstack/react-query and @tanstack/react-query-devtools must use the same version.",
    });
  }

  return violations;
}

async function pathExists(filePath: string) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function collectPackageJsonFiles(directory: string): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true }).catch(() => []);
  const files = await Promise.all(
    entries.map(async (entry): Promise<string[]> => {
      const entryPath = path.join(directory, entry.name);

      if (entry.isDirectory()) {
        return collectPackageJsonFiles(entryPath);
      }

      return entry.name === "package.json" ? [entryPath] : [];
    }),
  );

  return files.flat();
}

export async function checkDependencies(rootDirectory = process.cwd()) {
  const packageJsonFiles = [
    path.join(rootDirectory, "package.json"),
    ...(await collectPackageJsonFiles(path.join(rootDirectory, "apps"))),
    ...(await collectPackageJsonFiles(path.join(rootDirectory, "packages"))),
  ];

  const violations: DependencyViolation[] = [];

  if (!(await pathExists(path.join(rootDirectory, "bun.lock")))) {
    violations.push({
      file: path.join(rootDirectory, "bun.lock"),
      message: "bun.lock is required.",
    });
  }

  for (const packageJsonPath of packageJsonFiles) {
    const manifest = JSON.parse(await readFile(packageJsonPath, "utf8")) as PackageManifest;
    violations.push(...validateManifest(packageJsonPath, manifest));
  }

  return violations;
}

async function main() {
  const violations = await checkDependencies();

  if (violations.length === 0) {
    console.log("Dependency check passed.");
    return;
  }

  for (const violation of violations) {
    console.error(`${path.relative(process.cwd(), violation.file)}: ${violation.message}`);
  }

  process.exitCode = 1;
}

const entryPath = process.argv[1] ? path.resolve(process.argv[1]) : undefined;
if (entryPath === fileURLToPath(import.meta.url)) {
  void main();
}
