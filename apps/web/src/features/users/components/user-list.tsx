"use client";

import { UserCard } from "@/entities/user";
import { useUsersQuery } from "@/features/users/hooks/use-users-query";
import { EmptyState } from "@/shared/ui/feedback/empty-state";
import { ErrorState } from "@/shared/ui/feedback/error-state";
import { LoadingState } from "@/shared/ui/feedback/loading-state";

export function UserList() {
  const usersQuery = useUsersQuery();

  if (usersQuery.isLoading) {
    return <LoadingState label="Loading users" />;
  }

  if (usersQuery.isError) {
    return <ErrorState description="Users could not be loaded. Check the API boundary." />;
  }

  if (!usersQuery.data?.length) {
    return <EmptyState title="No users yet" description="Connect your real users API here." />;
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {usersQuery.data.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}
