import { z } from "zod";

export const MAX_GUESTS = 20;

/** What a guest sends from the RSVP form. */
export const rsvpSchema = z
  .object({
    guestName: z.string().trim().min(2, "Please enter your name").max(100, "Name is too long"),
    phone: z
      .string()
      .trim()
      .max(20, "Phone number is too long")
      .regex(/^$|^\+?[\d\s-]{7,20}$/, "Please enter a valid phone number"),
    attending: z.boolean(),
    guestCount: z.number().int().min(0).max(MAX_GUESTS, `At most ${MAX_GUESTS} guests`),
    message: z.string().trim().max(500, "Message is too long"),
  })
  .refine((v) => !v.attending || v.guestCount >= 1, {
    path: ["guestCount"],
    message: "Please tell us how many guests are coming",
  });

export type RsvpInput = z.infer<typeof rsvpSchema>;
