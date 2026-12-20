import { createServerFn } from "@tanstack/react-start";
import { rsvpSchema } from "./rsvp-schema";
import { saveRsvp } from "./rsvp.server";

export const submitRsvp = createServerFn({ method: "POST" })
  .inputValidator((d) => rsvpSchema.parse(d))
  .handler(async ({ data }) => saveRsvp(data));
