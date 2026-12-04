import { z } from "zod";
import { okSchema } from "../common";

export const presignInput = z.object({
  filename: z.string(),
  content_type: z.enum(["image/jpeg", "image/png", "image/webp", "image/avif"]),
  size_bytes: z
    .number()
    .int()
    .min(1)
    .max(5 * 1024 * 1024),
});
export type PresignInput = z.infer<typeof presignInput>;

export const presignOutput = z.object({
  key: z.string(),
  upload_url: z.string(),
  public_url: z.string().nullable(),
  expires_in_seconds: z.number().int(),
});
export type PresignOutput = z.infer<typeof presignOutput>;

export const adminUploadEndpoints = {
  "@post/api/admin/uploads/presign": {
    input: presignInput,
    output: presignOutput,
  },
  "@delete/api/admin/uploads": {
    input: z.object({ key: z.string() }), // only keys under "covers/"
    output: okSchema,
  },
};
