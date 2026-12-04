// lib/api/server.ts  (server only: never import from a Client Component)
import "server-only";

/**
 * Per-call helper for Server Components, Route Handlers and Server Actions.
 *
 *   const cookie = (await cookies()).toString();
 *   await $fetch("@get/api/admin/books", { ...serverInit(cookie) });
 *
 * - `cookie`: forwards the user's session cookie.
 * - `origin`: the API rejects POST/PATCH/DELETE whose Origin/Referer does not
 *   match APP_ORIGIN, and a server-side fetch does not send Origin by itself.
 */
export const serverInit = (cookie?: string) => ({
  headers: {
    ...(cookie ? { cookie } : {}),
    origin: process.env.APP_ORIGIN ?? "",
  },
});
