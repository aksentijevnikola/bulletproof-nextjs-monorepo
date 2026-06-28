import { afterEach, expect, test, vi } from "vitest";

import { fetchClient } from "./fetch-client";

afterEach(() => {
  vi.unstubAllGlobals();
});

test("serializes plain objects as JSON and sets the content type", async () => {
  const fetchMock = vi.fn().mockResolvedValue(
    new Response(JSON.stringify({ ok: true }), {
      headers: { "Content-Type": "application/json" },
    }),
  );
  vi.stubGlobal("fetch", fetchMock);

  await fetchClient({
    body: { name: "Example" },
    method: "POST",
    path: "/api/example",
  });

  const request = fetchMock.mock.calls[0]?.[1];
  const headers = new Headers(request?.headers);

  expect(request?.body).toBe(JSON.stringify({ name: "Example" }));
  expect(headers.get("Content-Type")).toBe("application/json");
});

test("preserves native request bodies without forcing a JSON content type", async () => {
  const fetchMock = vi.fn().mockResolvedValue(
    new Response(JSON.stringify({ ok: true }), {
      headers: { "Content-Type": "application/json" },
    }),
  );
  vi.stubGlobal("fetch", fetchMock);
  const body = new URLSearchParams({ query: "example" });

  await fetchClient({
    body,
    method: "POST",
    path: "/api/example",
  });

  const request = fetchMock.mock.calls[0]?.[1];
  const headers = new Headers(request?.headers);

  expect(request?.body).toBe(body);
  expect(headers.has("Content-Type")).toBe(false);
});

test("preserves an explicit content type for JSON bodies", async () => {
  const fetchMock = vi.fn().mockResolvedValue(
    new Response(JSON.stringify({ ok: true }), {
      headers: { "Content-Type": "application/json" },
    }),
  );
  vi.stubGlobal("fetch", fetchMock);

  await fetchClient({
    body: { name: "Example" },
    headers: new Headers({ "Content-Type": "application/vnd.api+json" }),
    method: "POST",
    path: "/api/example",
  });

  const request = fetchMock.mock.calls[0]?.[1];
  const headers = new Headers(request?.headers);

  expect(headers.get("Content-Type")).toBe("application/vnd.api+json");
});

test("rejects unsupported object request bodies", async () => {
  const fetchMock = vi.fn();
  vi.stubGlobal("fetch", fetchMock);

  await expect(
    fetchClient({
      body: new Date("2026-01-01T00:00:00.000Z") as never,
      method: "POST",
      path: "/api/example",
    }),
  ).rejects.toThrow("Unsupported request body");

  expect(fetchMock).not.toHaveBeenCalled();
});
