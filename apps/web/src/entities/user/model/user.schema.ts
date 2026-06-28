import { userSchema, usersResponseSchema } from "@repo/api-contracts/users";
import type { z } from "zod";

export { userSchema };

export const usersSchema = usersResponseSchema;

export type User = z.infer<typeof userSchema>;
