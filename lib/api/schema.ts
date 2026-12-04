// lib/api/schema.ts
import { createSchema } from "@better-fetch/fetch";
import { catalogEndpoints } from "./modules/catalog";
import { requestEndpoints } from "./modules/requests";
import { authEndpoints } from "./modules/auth";
import { adminBookEndpoints } from "./modules/admin-books";
import { adminRequestEndpoints } from "./modules/admin-requests";
import { adminUploadEndpoints } from "./modules/admin-uploads";

/** Every endpoint, merged. Add a new module here when you create one. */
export const schema = createSchema(
  {
    ...catalogEndpoints,
    ...requestEndpoints,
    ...authEndpoints,
    ...adminBookEndpoints,
    ...adminRequestEndpoints,
    ...adminUploadEndpoints,
  },
  { strict: true }, // calling an undefined endpoint is a type error
);
