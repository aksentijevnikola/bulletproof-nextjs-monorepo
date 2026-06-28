import type { Session } from "@/shared/auth/session";

export function canAccessDashboard(session: Session) {
  return Boolean(session.user);
}
