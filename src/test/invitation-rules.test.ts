import { describe, expect, it } from "vitest";
import { timeUntil } from "@/lib/countdown";
import { rsvpSchema } from "@/lib/rsvp-schema";
import { defaultLanguage, translateInvitation, localizeInvitation, couple_, weddingMoment } from "@/content/wedding";

const base = { guestName: "Asha Patel", phone: "", attending: true, guestCount: 2, message: "" };

describe("RSVP rules", () => {
  it("accepts a reply with only the required details (phone and message optional)", () => {
    expect(rsvpSchema.safeParse(base).success).toBe(true);
  });
  it("needs a guest name", () => {
    expect(rsvpSchema.safeParse({ ...base, guestName: " " }).success).toBe(false);
  });
  it("needs at least one guest when attending, but none when declining", () => {
    expect(rsvpSchema.safeParse({ ...base, guestCount: 0 }).success).toBe(false);
    expect(rsvpSchema.safeParse({ ...base, attending: false, guestCount: 0 }).success).toBe(true);
  });
  it("rejects a phone number that is not a number", () => {
    expect(rsvpSchema.safeParse({ ...base, phone: "call me" }).success).toBe(false);
    expect(rsvpSchema.safeParse({ ...base, phone: "+91 98765 43210" }).success).toBe(true);
  });
});

describe("countdown", () => {
  it("counts down to Hast Melap, 8:00 PM IST on 24 January 2027", () => {
    const oneDayOneHourBefore = Date.UTC(2027, 0, 23, 13, 29, 55); // 23 Jan, 6:59:55 PM IST
    expect(timeUntil(weddingMoment, oneDayOneHourBefore)).toEqual({
      days: 1,
      hours: 1,
      minutes: 0,
      seconds: 5,
      done: false,
    });
  });
  it("is done once the moment has passed", () => {
    expect(timeUntil(weddingMoment, Date.UTC(2027, 0, 25)).done).toBe(true);
  });
});

describe("invitation languages", () => {
  it("opens in Gujarati by default", () => { expect(defaultLanguage).toBe("gu"); });
  it("switches supplied names without changing missing family details", () => {
    expect(localizeInvitation(couple_, "gu").groom.name).toBe("પ્રથમ મિલનભાઈ કરેલિયા");
    expect(localizeInvitation(couple_, "gu").groom.mother).toBeNull();
    expect(localizeInvitation(couple_, "en").groom.name).toBe("Pratham Milanbhai Kareliya");
  });
  it("translates the invitation action while keeping English available", () => {
    expect(translateInvitation("Open Invitation", "gu")).toBe("આમંત્રણ ખોલો");
    expect(translateInvitation("Open Invitation", "en")).toBe("Open Invitation");
  });
});
