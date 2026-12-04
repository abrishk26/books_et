import { z } from "zod";
import { cents, idParams, okSchema, paginated, paginationQuery } from "../common";

export const adminRequestSchema = z.object({
  id: z.string(),
  public_ref: z.string(),
  customer_name: z.string(),
  telegram_username: z.string(),
  customer_phone: z.string(),
  book_title: z.string(),
  quantity: z.number().int(),
  total_cents: cents,
  paid_cents: cents,
  remaining_cents: cents,
  telebirr_txn_id: z.string(),
  status: z.string(), // "half_paid" | "full_paid"
  deposit_status: z.string(), // "unverified" | ... (kept loose on purpose)
});
export type AdminRequest = z.infer<typeof adminRequestSchema>;

export const paymentStatsSchema = z.object({
  total_collected_cents: cents,
  outstanding_on_delivery_cents: cents,
  half_paid_count: z.number().int(),
  full_paid_count: z.number().int(),
});
export type PaymentStats = z.infer<typeof paymentStatsSchema>;

export const adminRequestEndpoints = {
  "@get/api/admin/requests": {
    query: paginationQuery.extend({
      status: z.enum(["all", "half_paid", "full_paid"]).optional(),
    }),
    output: paginated(adminRequestSchema),
  },
  "@post/api/admin/requests/:id/deposit/verify": {
    params: idParams,
    output: okSchema,
  },
  "@post/api/admin/requests/:id/deposit/reject": {
    params: idParams,
    output: okSchema,
  },
  "@post/api/admin/requests/:id/balance/received": {
    params: idParams,
    output: z.object({ amount_cents: cents, status: z.string() }),
  },
  "@get/api/admin/payments/stats": {
    output: paymentStatsSchema,
  },
};
