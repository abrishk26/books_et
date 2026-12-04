// lib/api/common.ts
import { z } from "zod";

/** All money is integer ETB cents. */
export const cents = z.number().int();

export const conditionSchema = z.enum(["new", "slightly_used", "used"]);
export type BookCondition = z.infer<typeof conditionSchema>;

/** `{ "ok": true }` */
export const okSchema = z.object({ ok: z.literal(true) });

/** Path params for `/:id` routes. */
export const idParams = z.object({ id: z.string() });

/** Shared pagination query (server clamps page_size to 1-50). */
export const paginationQuery = z.object({
  page: z.number().int().optional(),
  page_size: z.number().int().optional(),
});

/** `{ data: T[], page, page_size, total, total_pages }` */
export const paginated = <T extends z.ZodTypeAny>(item: T) =>
  z.object({
    data: z.array(item),
    page: z.number().int(),
    page_size: z.number().int(),
    total: z.number().int(),
    total_pages: z.number().int(),
  });
