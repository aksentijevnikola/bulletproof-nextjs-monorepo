import { spawn } from "node:child_process";
import process from "node:process";

const baseUrl = process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3000";

function waitForServer(url: string, timeoutMs: number) {
  const startedAt = Date.now();

  return new Promise<void>((resolve, reject) => {
    async function check() {
      const response = await fetch(url).catch(() => null);

      if (response?.ok) {
        resolve();
        return;
      }

      if (Date.now() - startedAt >= timeoutMs) {
        reject(new Error(`Server did not become ready at ${url}`));
        return;
      }

      setTimeout(check, 500);
    }

    check();
  });
}

function runCommand(command: string, args: string[], env: NodeJS.ProcessEnv) {
  return new Promise<number>((resolve) => {
    const child = spawn(command, args, {
      env,
      stdio: "inherit",
    });

    child.on("close", (code) => resolve(code ?? 1));
  });
}

function stopServer() {
  return new Promise<void>((resolve) => {
    const timeout = setTimeout(resolve, 2_000);

    server.once("close", () => {
      clearTimeout(timeout);
      resolve();
    });

    server.kill();
  });
}

const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start"], {
  env: process.env,
  stdio: "inherit",
});

async function main() {
  let exitCode = 1;

  try {
    await waitForServer(baseUrl, 60_000);
    exitCode = await runCommand("bun", ["x", "playwright", "test", "--reporter=line"], {
      ...process.env,
      PLAYWRIGHT_SKIP_WEBSERVER: "1",
    });
  } finally {
    await stopServer();
  }

  process.exit(exitCode);
}

main().catch(async (error: unknown) => {
  await stopServer();
  console.error(error);
  process.exit(1);
});
