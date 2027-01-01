import { describe, expect, it } from "vitest";
import { timeUntil } from "@/lib/countdown";
import { blessings, defaultLanguage, events, family, gujarati, notes, translateInvitation, localizeInvitation, couple_, venue, weddingMoment, gallery, images } from "@/content/wedding";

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
  it("opens in English by default", () => { expect(defaultLanguage).toBe("en"); });
  it("switches supplied names without changing missing family details", () => {
    expect(localizeInvitation(couple_, "gu").groom.name).toBe("પ્રથમ મિલનભાઈ કારેલીયા");
    expect(localizeInvitation(couple_, "gu").bride.first).toBe("ખુશાલી");
    expect(localizeInvitation(couple_, "en").groom.name).toBe("Pratham Milanbhai Kareliya");
  });
  it("translates the invitation action while keeping English available", () => {
    expect(translateInvitation("Open Invitation", "gu")).toBe("આમંત્રણ ખોલો");
    expect(translateInvitation("Open Invitation", "en")).toBe("Open Invitation");
  });
  it("keeps the Sanskrit verse in Devanagari in both languages", () => {
    const verse = [
      "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।",
      "निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥",
    ];
    expect(localizeInvitation(blessings, "en").verse).toEqual(verse);
    expect(localizeInvitation(blessings, "gu").verse).toEqual(verse);
  });
  it("does not include the removed Snehadhin family block", () => {
    expect("elders" in family).toBe(false);
    expect(JSON.stringify(family)).not.toContain("With Affection");
  });
  it("has a Gujarati rendering for every name and detail on the invitation", () => {
    const strings: string[] = [];
    const collect = (value: unknown): void => {
      if (typeof value === "string") { if (!value.startsWith("/") && !value.startsWith("http")) strings.push(value); }
      else if (Array.isArray(value)) value.forEach(collect);
      else if (value && typeof value === "object") Object.entries(value).forEach(([key, item]) => { if (key !== "id") collect(item); });
    };
    collect([blessings, couple_, events, family, notes, venue.name, venue.address]);
    expect(strings.filter((text) => !(text in gujarati))).toEqual([]);
  });
});


describe("invitation photos", () => {
  it("keeps gallery photos unique and does not repeat the couple-card portrait", () => {
    expect(new Set(gallery.map((photo) => photo.src)).size).toBe(gallery.length);
    expect(gallery.some((photo) => photo.src === images.couple)).toBe(false);
  });
});
