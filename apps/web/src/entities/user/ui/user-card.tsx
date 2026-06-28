import { Card, CardContent } from "@repo/ui/components/card";
import type { User } from "@/entities/user";

type UserCardProps = {
  user: User;
};

export function UserCard({ user }: UserCardProps) {
  return (
    <Card aria-label={`${user.name} profile`}>
      <CardContent>
        <div>
          <h3 className="font-semibold">{user.name}</h3>
          <p className="text-muted-foreground text-sm">{user.email}</p>
        </div>
      </CardContent>
    </Card>
  );
}
