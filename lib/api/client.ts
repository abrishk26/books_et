import { createFetch } from "@better-fetch/fetch";
import { apiErrorSchema } from "./errors";
import { schema } from "./schema";

export const $fetch = createFetch({
  baseURL: process.env.API_URL,
  schema,
  defaultError: apiErrorSchema,
  catchAllError: true,
});
