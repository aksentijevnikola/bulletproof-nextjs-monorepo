import "server-only";

import type { UserDto } from "@repo/api-contracts/users";

const users: UserDto[] = [
  {
    id: "1",
    name: "Example User",
    email: "user@example.com",
  },
];

export async function readUsers() {
  return users;
}
