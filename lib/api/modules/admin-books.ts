import { z } from "zod";
import { cents, conditionSchema, idParams, okSchema, paginated, paginationQuery } from "../common";

export const catalogStatsSchema = z.object({
  total: z.number().int(),
  added_this_month: z.number().int(),
});

export type CatalogStats = z.infer<typeof catalogStatsSchema>;

export const adminBookSchema = z.object({
  id: z.string(),
  title: z.string(),
  author: z.string(),
  price_cents: cents,
  stock_count: z.number().int(),
  stock_value_cents: cents,
  cover_url: z.string().nullable(),
  is_featured: z.boolean(),
  description: z.string().nullable(),
  condition: conditionSchema,
});
export type AdminBook = z.infer<typeof adminBookSchema>;

export const adminBookStatsSchema = z.object({
  total_titles: z.number().int(),
  copies_in_stock: z.number().int(),
  out_of_stock_count: z.number().int(),
  total_stock_value_cents: cents,
});
export type AdminBookStats = z.infer<typeof adminBookStatsSchema>;

export const createBookInput = z.object({
  title: z.string().max(300),
  author: z.string().max(200),
  price_cents: cents.min(0),
  stock_count: z.number().int().min(0),
  cover_key: z.string().optional(), // provide at most one cover field
  cover_url: z.url().optional(),
  description: z.string().max(2000).optional(),
  condition: conditionSchema.optional(), // defaults to "new"
});
export type CreateBookInput = z.infer<typeof createBookInput>;

export const updateBookInput = z.object({
  title: z.string().max(300).optional(),
  author: z.string().max(200).optional(),
  price_cents: cents.min(0).optional(),
  stock_count: z.number().int().min(0).optional(),
  is_featured: z.boolean().optional(),
  description: z.string().max(2000).nullable().optional(), // null/blank clears
  condition: conditionSchema.optional(), // null is rejected
  cover_key: z.string().nullable().optional(), // null clears the cover
  cover_url: z.url().nullable().optional(),
});
export type UpdateBookInput = z.infer<typeof updateBookInput>;

/* ------------------------------ Endpoints ------------------------------- */

export const adminBookEndpoints = {
  "@get/api/admin/books": {
    query: paginationQuery.extend({ query: z.string().optional() }),
    output: paginated(adminBookSchema),
  },
  "@get/api/admin/stats/catalog": {
    output: catalogStatsSchema,
  },
  "@post/api/admin/books": {
    input: createBookInput,
    output: z.object({ id: z.string() }),
  },
  "@patch/api/admin/books/:id": {
    params: idParams,
    input: updateBookInput,
    output: okSchema,
  },
  "@delete/api/admin/books/:id": {
    params: idParams,
    output: okSchema,
  },
  "@post/api/admin/books/:id/stock": {
    params: idParams,
    input: z.object({ delta: z.number().int() }),
    output: z.object({ stock_count: z.number().int() }),
  },
  "@get/api/admin/books/stats": {
    output: adminBookStatsSchema,
  },
};
