import { expect, test } from "vitest";

import { parseApiResponse } from "./parse-api-response";

test("preserves the HTTP status and text body for non-JSON error responses", async () => {
  const response = new Response("Unauthorized", {
    status: 401,
    statusText: "Unauthorized",
  });

  await expect(parseApiResponse(response)).rejects.toMatchObject({
    status: 401,
    message: "Unauthorized",
    details: "Unauthorized",
  });
});
