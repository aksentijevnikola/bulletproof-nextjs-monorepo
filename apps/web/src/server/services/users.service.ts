import "server-only";

import { usersResponseSchema } from "@repo/api-contracts/users";

import { readUsers } from "@/server/dal/users.dal";

export async function getUsers() {
  return usersResponseSchema.parse(await readUsers());
}
