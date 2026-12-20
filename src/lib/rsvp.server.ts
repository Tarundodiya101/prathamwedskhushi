import { supabaseAdmin } from "@/integrations/supabase/client.server";
import type { RsvpInput } from "./rsvp-schema";

export async function saveRsvp(input: RsvpInput): Promise<{ ok: boolean }> {
  const { error } = await supabaseAdmin.from("rsvps").insert({
    guest_name: input.guestName,
    phone: input.phone === "" ? null : input.phone,
    attending: input.attending,
    guest_count: input.attending ? input.guestCount : 0,
    message: input.message === "" ? null : input.message,
  });
  if (error) {
    console.error("RSVP insert failed", error.message);
    return { ok: false };
  }
  return { ok: true };
}
