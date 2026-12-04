import { z } from "zod";
import { cents, conditionSchema, idParams, paginated, paginationQuery } from "../common";

export const bookCardSchema = z.object({
  id: z.string(),
  title: z.string(),
  author: z.string(),
  cover_url: z.string().nullable(),
  price_cents: cents,
  condition: conditionSchema,
});
export type BookCard = z.infer<typeof bookCardSchema>;

export const bookDetailSchema = z.object({
  id: z.string(),
  title: z.string(),
  author: z.string(),
  price_cents: cents,
  stock_count: z.number().int(),
  cover_url: z.string().nullable(),
  description: z.string().nullable(),
  condition: conditionSchema,
});
export type BookDetail = z.infer<typeof bookDetailSchema>;

export const paymentConfigSchema = z.object({
  telebirr_number: z.string(),
  deposit_ratio: z.object({
    numerator: z.number().int(),
    denominator: z.number().int(),
  }),
});
export type PaymentConfig = z.infer<typeof paymentConfigSchema>;

export const catalogEndpoints = {
  "@get/api/books": {
    query: paginationQuery.extend({ query: z.string().max(200).optional() }),
    output: paginated(bookCardSchema),
  },
  "@get/api/books/featured": {
    output: z.array(bookCardSchema),
  },
  "@get/api/books/:id": {
    params: idParams,
    output: bookDetailSchema,
  },
  "@get/api/config/payment": {
    output: paymentConfigSchema,
  },
};
