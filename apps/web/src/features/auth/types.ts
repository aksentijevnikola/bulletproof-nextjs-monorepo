import type { SessionUser } from "@/shared/auth/session";

export type LoginResponse = {
  user: SessionUser;
  authenticated: true;
};
