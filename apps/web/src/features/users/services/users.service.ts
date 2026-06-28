import { type User, usersSchema } from "@/entities/user";
import { fetchClient } from "@/shared/api";

export async function getUsers(): Promise<User[]> {
  return fetchClient({
    method: "GET",
    path: "/api/users",
    schema: usersSchema,
  });
}

export const usersService = {
  getUsers,
};
