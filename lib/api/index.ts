// lib/api/index.ts  (client-safe barrel; import `serverInit` from "@/lib/api/server")
export { $fetch } from "./client";
export { apiErrorSchema, type ApiError } from "./errors";
export { conditionSchema, type BookCondition } from "./common";

export * from "./modules/catalog";
export * from "./modules/requests";
export * from "./modules/auth";
export * from "./modules/admin-books";
export * from "./modules/admin-requests";
export * from "./modules/admin-uploads";
