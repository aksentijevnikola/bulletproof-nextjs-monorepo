import { expect, test } from "vitest";

import { parseApiResponse } from "./parse-api-response";

test("preserves error details without exposing the response body as the public message", async () => {
  const response = new Response("database connection string leaked", {
    status: 500,
    statusText: "Internal Server Error",
  });

  await expect(parseApiResponse(response)).rejects.toMatchObject({
    status: 500,
    message: "The service is temporarily unavailable. Please try again.",
    details: "database connection string leaked",
  });
});
