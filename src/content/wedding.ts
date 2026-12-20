import opening from "@/assets/opening.jpg.asset.json";
import temple from "@/assets/temple.jpg.asset.json";
import corridor from "@/assets/corridor.jpg.asset.json";
import ganesha from "@/assets/ganesha.jpg.asset.json";
import skyline from "@/assets/skyline.webp.asset.json";
import couple from "@/assets/couple-portrait-web.jpg.asset.json";
import evGeet from "@/assets/ev-geet.jpg.asset.json";
import evMandap from "@/assets/ev-mandap.jpg.asset.json";
import evMamera from "@/assets/ev-mamera.jpg.asset.json";
import evGarba from "@/assets/ev-garba.jpg.asset.json";
import evJaan from "@/assets/ev-jaan.jpg.asset.json";
import evHast from "@/assets/ev-hast.jpg.asset.json";
import evBhojan from "@/assets/ev-bhojan.jpg.asset.json";
import holdingHands from "@/assets/couple-holding-hands.jpg.asset.json";
import carvedPillars from "@/assets/couple-carved-pillars.jpg.asset.json";
import dancing from "@/assets/couple-dancing.jpg.asset.json";
import stoneSteps from "@/assets/couple-stone-steps.jpg.asset.json";
import sunset from "@/assets/couple-sunset.jpg.asset.json";

/**
 * Every word and picture of the invitation lives in this file.
 * A value of `null` means the detail has not been provided yet: the site shows
 * a clearly marked "to be announced" line instead of inventing anything.
 */

export interface Person {
  /** Full name, or null while awaited. */
  name: string | null;
  mother: string | null;
  father: string | null;
  place: string | null;
  /** Short name for headings. */
  first?: string;
}

export const images = {
  opening: opening.url,
  temple: temple.url,
  corridor: corridor.url,
  ganesha: ganesha.url,
  skyline: skyline.url,
  couple: couple.url,
  coupleAlt: "Pratham and Khushi sharing a tender moment",
};

export const couple_ = {
  groom: { name: "Pratham Milanbhai Kareliya", first: "Pratham", mother: null, father: null, place: null } as Person,
  bride: { name: "Khushi Chimanbhai Parmar", first: "Khushi", mother: null, father: null, place: null } as Person,
};

/** Hast Melap: Sunday 24 January 2027, 8:00 PM India time. */
export const weddingMoment = "2027-01-24T20:00:00+05:30";
export const weddingDay = "Sunday";
export const weddingDateLong = "24th January 2027";
export const weddingDateShort = "24 · 01 · 2027";

export const blessings = {
  invocation: "Shree Ganeshay Namah",
  verse: [
    "O Lord of the curved trunk and mighty form,",
    "radiant as a million suns,",
    "bless all our endeavours, always, to be free of obstacles.",
  ],
  deities: [
    "Shri Khodiyar Maa",
    "Shri Khetaliya Dada",
    "Shri Brahmani Maa",
    "Shri Sikotar Maa",
    "Shri Surapura Pujdada",
  ],
};

export const venue = {
  name: "Crystal Palace Farm",
  /** City / full address not on the card: awaited. */
  address: null as string | null,
  /** Google link shared by the family: opens the exact place. */
  directionsUrl: "https://share.google/skkg6GFrNYzpCxCis",
  /** Text Google Maps can pin without doubt (name + city), or null to show no embedded map. */
  mapQuery: null as string | null,
};

export interface WeddingEvent {
  id: string;
  name: string;
  tithi: string;
  day: string;
  date: string;
  time: string;
  venue: string;
  description: string;
  image: string;
}

export const events: WeddingEvent[] = [
  {
    id: "geet-gunjan",
    name: "Geet Gunjan",
    tithi: "Posh Sud Punam",
    day: "Friday",
    date: "22 January 2027",
    time: "7:00 PM",
    venue: "At our residence",
    description: "An evening of traditional wedding songs, music and blessings at home.",
    image: evGeet.url,
  },
  {
    id: "mandap-muhurat",
    name: "Mandap Muhurat & Ganesh Sthapana",
    tithi: "Posh Vad 1",
    day: "Saturday",
    date: "23 January 2027",
    time: "7:30 AM",
    venue: "Crystal Palace Farm",
    description:
      "The mandap is consecrated and Lord Ganesha is invoked to bless the celebrations. You are warmly requested to grace the occasion.",
    image: evMandap.url,
  },
  {
    id: "mamera",
    name: "Mamera",
    tithi: "Posh Vad 1",
    day: "Saturday",
    date: "23 January 2027",
    time: "3:00 PM",
    venue: "Crystal Palace Farm",
    description: "A cherished tradition of love, gifts and blessings from the maternal family.",
    image: evMamera.url,
  },
  {
    id: "ras-garba",
    name: "Ras Garba",
    tithi: "Posh Vad 1",
    day: "Saturday",
    date: "23 January 2027",
    time: "9:00 PM",
    venue: "Crystal Palace Farm",
    description: "A night of garba, dandiya and joyful dancing with family and friends.",
    image: evGarba.url,
  },
  {
    id: "jaan-aagman",
    name: "Jaan Aagman",
    tithi: "Posh Vad 2",
    day: "Sunday",
    date: "24 January 2027",
    time: "7:00 PM",
    venue: "Crystal Palace Farm",
    description: "The groom's wedding procession arrives and is welcomed with honour.",
    image: evJaan.url,
  },
  {
    id: "bhojan-samarambh",
    name: "Bhojan Samarambh",
    tithi: "Posh Vad 2",
    day: "Sunday",
    date: "24 January 2027",
    time: "7:00 PM",
    venue: "Crystal Palace Farm",
    description: "The wedding feast. You are warmly requested to join us for dinner.",
    image: evBhojan.url,
  },
  {
    id: "hast-melap",
    name: "Hast Melap",
    tithi: "Posh Vad 2",
    day: "Sunday",
    date: "24 January 2027",
    time: "8:00 PM",
    venue: "Crystal Palace Farm",
    description: "The sacred joining of hands, as two souls are united in marriage.",
    image: evHast.url,
  },
];

export const notes = [
  "The Aanu ceremony will be held together with the wedding.",
  "The custom of gifting utensils (Vasan) has been discontinued.",
];

export const family = {
  awaiting: {
    title: "Eagerly Awaiting Your Presence",
    lead: "Shri Kaushil Chimanbhai Parmar",
    rows: [
      ["Shri Ravi Bharatbhai Parmar", "Smt. Mohita Ravi Parmar"],
      ["Shri Karan Bharatbhai Parmar"],
      ["Shri Rutvik Bharatbhai Parmar", "Smt. Khushi Rutvik Parmar"],
      ["Shri Daksh Prakashbhai Parmar", "Kum. Urvi Prakashbhai Parmar"],
      ["Shri Riyansh Ravibhai Parmar"],
    ],
  },
  groups: [
    {
      title: "Maternal Family",
      subtitle: "Mosal Paksh",
      names: [
        "Shri Babubhai Chimanbhai Harsora",
        "Shri Rajeshbhai Babubhai Harsora",
        "Shri Meet Rajeshbhai Harsora",
        "Shri Kantibhai Chimanbhai Harsora",
        "Shri Jagdishbhai Chimanbhai Harsora",
      ],
    },
    {
      title: "Sisters & Brothers-in-law",
      subtitle: "Ben – Banevi",
      names: [
        "Gan. Swa. Ramaben Bharatkumar Panchal (Ahmedabad)",
        "Gan. Swa. Manjulaben Maheshkumar Solanki (Vadodara)",
      ],
    },
    {
      title: "Son-in-law's Family",
      subtitle: "Jamai Paksh",
      names: ["Smt. Avniben Kaushalkumar Makwana"],
    },
    {
      title: "Nephew's Side",
      subtitle: "Bhanej Paksh",
      names: ["Shri Vivaan Kaushalkumar Makwana"],
    },
  ],
  tahuko: [
    {
      lines: [
        "I am little Vivaan, bringing a message of love,",
        "do come, dear guests, to my beloved Masi's wedding!",
      ],
    },
    {
      lines: [
        "I am little Riyansh, with the sweetest words to say,",
        "I invite you all to my beloved Fai's wedding!",
      ],
    },
  ],
};

/** Photographs supplied by the family. */
export const gallery = [
  { src: carvedPillars.url, alt: "Pratham and Khushi beneath carved stone pillars", tall: true },
  { src: stoneSteps.url, alt: "Pratham and Khushi together on stone steps", tall: false },
  { src: dancing.url, alt: "Pratham and Khushi dancing beside the water", tall: true },
  { src: couple.url, alt: images.coupleAlt, tall: true },
  { src: holdingHands.url, alt: "Pratham and Khushi holding hands", tall: true },
  { src: sunset.url, alt: "Pratham and Khushi overlooking a fort at sunset", tall: true },
];
