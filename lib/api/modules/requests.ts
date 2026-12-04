import { z } from "zod";
import { cents } from "../common";

export const createRequestInput = z.object({
  book_id: z.string().optional(),
  book_title: z.string().min(1).max(300),
  customer_name: z.string().min(1).max(200),
  telegram_username: z.string(), // 5-32 chars, server strips one leading "@"
  customer_phone: z.string(), // Ethiopian mobile: 09..., 07..., +2519..., +2517...
  quantity: z.number().int().min(1).max(5),
  telebirr_txn_id: z.string().min(1).max(128),
  paid_from_phone: z.string(),
});
export type CreateRequestInput = z.infer<typeof createRequestInput>;

export const createRequestOutput = z.object({
  unit_price_cents: cents,
  quantity: z.number().int(),
  total_cents: cents,
  due_now_cents: cents,
  balance_on_delivery_cents: cents,
  status: z.string(), // "half_paid" on creation
  public_ref: z.string(),
  message: z.string(),
});
export type CreateRequestOutput = z.infer<typeof createRequestOutput>;

export const requestEndpoints = {
  "@post/api/requests": {
    input: createRequestInput,
    output: createRequestOutput,
  },
};
