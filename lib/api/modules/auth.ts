import { z } from "zod";
import { okSchema } from "../common";

export const userSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string(),
  role: z.string(), // "admin" or a non-admin role
});
export type User = z.infer<typeof userSchema>;

export const authResponseSchema = z.object({
  user: userSchema,
  session: z.object({
    id: z.string(),
    expires_at: z.string(),
  }),
});
export type AuthResponse = z.infer<typeof authResponseSchema>;

export const sessionListItemSchema = z.object({
  id: z.string(),
  current: z.boolean(),
  ip_address: z.string().nullable(),
  user_agent: z.string().nullable(),
  expires_at: z.string(),
  created_at: z.string(),
});
export type SessionListItem = z.infer<typeof sessionListItemSchema>;

export const authEndpoints = {
  "@post/api/auth/sign-in/email": {
    input: z.object({ email: z.email(), password: z.string() }),
    output: authResponseSchema,
  },
  "@get/api/auth/get-session": {
    output: authResponseSchema.nullable(), // null when signed out
  },
  "@post/api/auth/sign-out": {
    output: okSchema,
  },
  "@post/api/auth/change-password": {
    input: z.object({
      current_password: z.string(),
      new_password: z.string().min(12), // 12-1024 bytes on the server
    }),
    output: okSchema,
  },
  "@get/api/auth/list-sessions": {
    output: z.object({ sessions: z.array(sessionListItemSchema) }),
  },
  "@post/api/auth/revoke-session": {
    input: z.object({ session_id: z.string() }),
    output: okSchema,
  },
};
