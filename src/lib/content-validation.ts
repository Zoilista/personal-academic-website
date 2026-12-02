
import { z } from "zod";

import { contentTranslationsSchema } from "@/lib/content-schemas";
import type { ContentKind } from "@/types/content";

export type ValidatedContentPayload = z.infer<
  typeof contentTranslationsSchema
>;

export function validateContentPayload(
  type: ContentKind,
  payload: unknown
) {
  const payloadObject =
    typeof payload === "object" &&
    payload !== null &&
    !Array.isArray(payload)
      ? payload
      : {};

  return contentTranslationsSchema.safeParse({
    ...payloadObject,
    type,
  });
}
