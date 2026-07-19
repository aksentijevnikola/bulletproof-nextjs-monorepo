import { type User, usersSchema } from "@/entities/user";
import { fetchClient } from "@/shared/api";

export async function getUsers(signal?: AbortSignal): Promise<User[]> {
  return fetchClient({
    method: "GET",
    path: "/api/users",
    schema: usersSchema,
    signal,
  });
}

export const usersService = {
  getUsers,
};
