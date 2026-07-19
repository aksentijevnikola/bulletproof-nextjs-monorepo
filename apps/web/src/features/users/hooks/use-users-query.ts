import { useQuery } from "@tanstack/react-query";

import { usersService } from "@/features/users/services/users.service";

export const usersQueryKey = ["users"] as const;

export function useUsersQuery() {
  return useQuery({
    queryKey: usersQueryKey,
    queryFn: ({ signal }) => usersService.getUsers(signal),
  });
}
