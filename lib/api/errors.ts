// lib/api/errors.ts
import { z } from "zod";

/**
 * The single error envelope returned by every failing endpoint:
 * { "error": { "code", "message", "fields"? } }
 */
export const apiErrorSchema = z.object({
  error: z.object({
    code: z.string(),
    message: z.string(),
    /** Present on 422 validation_error: { field: "reason" } */
    fields: z.record(z.string(), z.string()).optional(),
    /** Admin verify may include this; move to top level if your API does. */
    retry_after_seconds: z.number().optional(),
  }),
});

export type ApiError = z.infer<typeof apiErrorSchema>;
