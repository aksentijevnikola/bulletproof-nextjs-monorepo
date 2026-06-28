import { expect, test } from "vitest";

import { GET } from "@/app/api/health/route";

test("health route returns status ok", async () => {
  const response = GET();

  await expect(response.json()).resolves.toEqual({
    status: "ok",
    service: "next-react-application-shell",
  });
});
