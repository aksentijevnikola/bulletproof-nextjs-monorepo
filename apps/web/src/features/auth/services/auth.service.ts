import type { LoginInput } from "@/features/auth/schemas/login.schema";
import type { LoginResponse } from "@/features/auth/types";

export async function login(input: LoginInput): Promise<LoginResponse> {
  return {
    user: {
      id: "demo-user",
      name: "Application Owner",
      email: input.email,
    },
    authenticated: true,
  };
}

export const authService = {
  login,
};
