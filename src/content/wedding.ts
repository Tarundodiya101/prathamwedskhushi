import opening from "@/assets/opening.jpg.asset.json";
import temple from "@/assets/temple.jpg.asset.json";
import corridor from "@/assets/corridor.jpg.asset.json";
import ganesha from "@/assets/ganesha.jpg.asset.json";
import openingWide from "@/assets/opening-wide.jpg.asset.json";
import templeWide from "@/assets/temple-wide.jpg.asset.json";
import corridorWide from "@/assets/corridor-wide.jpg.asset.json";
import ganeshaWide from "@/assets/ganesha-wide.jpg.asset.json";
import entranceVideo from "@/assets/ram-seated-opening-4k.mp4.asset.json";
import entrancePoster from "@/assets/temple-opening-clear.jpg.asset.json";
import entranceFinal from "@/assets/ram-seated-final-4k.jpg.asset.json";
import skyline from "@/assets/skyline.webp.asset.json";
import couple from "@/assets/moment-embrace.jpg.asset.json";
import momentTempleWalk from "@/assets/moment-temple-walk.jpg.asset.json";
import momentHenna from "@/assets/moment-henna.jpg.asset.json";
import momentDance from "@/assets/moment-dance.jpg.asset.json";
import momentOldCity from "@/assets/moment-old-city.jpg.asset.json";
import momentPigeons from "@/assets/moment-pigeons.jpg.asset.json";
import momentPavilion from "@/assets/moment-pavilion.jpg.asset.json";
import evGeet from "@/assets/ev-geet.jpg.asset.json";
import evMandap from "@/assets/ev-mandap.jpg.asset.json";
import evMamera from "@/assets/ev-mamera.jpg.asset.json";
import evGarba from "@/assets/ev-garba.jpg.asset.json";
import evJaan from "@/assets/ev-jaan.jpg.asset.json";
import evHast from "@/assets/ev-hast.jpg.asset.json";
import evBhojan from "@/assets/ev-bhojan.jpg.asset.json";
import song from "@/assets/mangal-rang.mp3.asset.json";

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
  entranceVideo: entranceVideo.url,
  entrancePoster: entrancePoster.url,
  entranceFinal: entranceFinal.url,
  opening: opening.url,
  temple: temple.url,
  corridor: corridor.url,
  ganesha: ganesha.url,
  /** Wide-screen versions of the four temple scenes, used on landscape screens. */
  openingWide: openingWide.url,
  templeWide: templeWide.url,
  corridorWide: corridorWide.url,
  ganeshaWide: ganeshaWide.url,
  skyline: skyline.url,
  couple: couple.url,
  coupleAlt: "Pratham and Khushali sharing a close embrace",
};

/** Song supplied by the family; starts when the invitation is opened. */
export const music = { src: song.url };

export const couple_ = {
  groom: {
    name: "Pratham Milanbhai Kareliya",
    first: "Pratham",
    mother: "Smt. Jyotiben",
    father: "Late Milanbhai Jayantilal Kareliya",
    place: "Native of Mota Dadva · now in Surat",
  } as Person,
  bride: {
    name: "Khushali Chimanbhai Parmar",
    first: "Khushali",
    mother: "Smt. Jignaben",
    father: "Shri Chimanbhai Jivrajbhai Parmar",
    place: "Native of Madhiya · now in Surat",
  } as Person,
};

/** Hast Melap: Sunday 24 January 2027, 8:00 PM India time. */
export const weddingMoment = "2027-01-24T20:00:00+05:30";
export const weddingDay = "Sunday";
export const weddingDateLong = "24th January 2027";
export const weddingDateShort = "24 · 01 · 2027";

export const blessings = {
  invocation: "Shree Ganeshay Namah",
  // Sanskrit stays in Devanagari in both languages; it is not transliterated or translated.
  verse: [
    "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।",
    "निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥",
  ],
  deities: [
    "Shri Chamunda Maa",
    "Shri Mahadev",
    "Shri Surapura Dada",
    "Shri Khodiyar Mataji",
    "Shri Vishwakarma",
  ],
};

export const venue = {
  name: "Crystal Palace Farm",
  address: "Opposite Vedant Bungalows, Dukhiyana Darbar Road, Mota Varachha, Surat" as string | null,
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
    time: "9:00 PM",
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
    id: "jaan-prasthan",
    name: "Jaan Prasthan",
    tithi: "Posh Vad 2",
    day: "Sunday",
    date: "24 January 2027",
    time: "4:00 PM",
    venue: "From C-41, Karma Anand, beside Vedant, Dukhiyana Darbar Road",
    description: "The groom's wedding procession sets out for the venue with music and joy.",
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
  "This invitation reaches you digitally. Kindly accept it as our personal invitation and do join us with your heartfelt blessings.",
];

export const family = {
  awaiting: {
    title: "Eagerly Awaiting Your Presence",
    lead: "Shri Jay Milanbhai Kareliya",
    rows: [
      ["Shri Yuvraj Rameshbhai Kareliya", "Shri Dev Ajaybhai Kareliya"],
      ["Bhumi Jaykumar Kareliya", "Kum. Shreya Rameshbhai Kareliya"],
    ],
  },
  groups: [
    {
      title: "Maternal Family",
      subtitle: "Mosal Paksh",
      names: [
        "Shri Pravinbhai Manjibhai Vaghela",
        "Shri Jigneshbhai Pravinbhai Vaghela",
        "Shri Rupeshbhai Pravinbhai Vaghela",
        "Shri Parth Jigneshbhai Vaghela",
      ],
    },
    {
      title: "Paternal Aunt & Uncle",
      subtitle: "Fai – Fuva",
      names: ["Smt. Ushaben Hasmukhlal Dodiya"],
    },
    {
      title: "Nephews' Side",
      subtitle: "Bhanej Paksh",
      names: ["Shri Tarunbhai Hasmukhbhai Dodiya", "Shri Hardikbhai Hasmukhbhai Dodiya"],
    },
  ],
  /** "Li. Snehadhin": the family members who send the invitation with affection. */
  elders: {
    title: "With Affection",
    subtitle: "Li. Snehadhin",
    names: [
      "Late Chhotalal Karshanbhai Kareliya",
      "Late Shardaben Chhotalal Kareliya",
      "Late Ranchhodbhai Chhotalal Kareliya",
      "Gan. Swa. Chandrikaben Ranchhodbhai Kareliya",
      "Shri Jayantilal Chhotalal Kareliya",
      "Smt. Chandrikaben Jayantilal Kareliya",
      "Late Milanbhai Jayantilal Kareliya",
      "Gan. Swa. Jyotiben Milanbhai Kareliya",
      "Shri Rameshbhai Jayantilal Kareliya",
      "Smt. Jalpaben Rameshbhai Kareliya",
      "Shri Ajaybhai Ranchhodbhai Kareliya",
      "Smt. Jyotiben Ajaybhai Kareliya",
      "Shri Rahulbhai Ranchhodbhai Kareliya",
    ],
  },
  tahuko: [
    {
      lines: [
        "Your arrival will fill the flowers with fragrance,",
        "and birds will soar with joy across the high skies;",
        "do grace our dear brother's wedding,",
        "and our hearts will overflow with happiness.",
      ],
      by: "Shreya, Yuvraj, Dev, Rajvi, Devangi, Dhyani, Miha, Parth, Shivansh",
    },
  ],
};

/** The seven individual pre-wedding photographs supplied by the family (portrait, 2:3). */
export const gallery = [
  { src: momentTempleWalk.url, alt: "Pratham and Khushali walking beneath a carved temple arch" },
  { src: couple.url, alt: images.coupleAlt },
  { src: momentHenna.url, alt: "Pratham and Khushali holding hands, showing Khushali's henna and bangles" },
  { src: momentDance.url, alt: "Pratham and Khushali dancing in a lakeside stone pavilion" },
  { src: momentOldCity.url, alt: "Pratham and Khushali together in the old city" },
  { src: momentPigeons.url, alt: "Pratham and Khushali by the lakeside as pigeons fly overhead" },
  { src: momentPavilion.url, alt: "Pratham and Khushali twirling beneath a carved stone pavilion" },
];

export type InvitationLanguage = "gu" | "en";
export const defaultLanguage: InvitationLanguage = "en";

/** Gujarati renderings of the supplied details and invitation copy. */
export const gujarati: Record<string, string> = {
  "Pratham": "પ્રથમ", "Khushali": "ખુશાલી",
  "Pratham Milanbhai Kareliya": "પ્રથમ મિલનભાઈ કારેલીયા",
  "Khushali Chimanbhai Parmar": "ખુશાલી ચિમનભાઈ પરમાર",
  "Shree Ganeshay Namah": "શ્રી ગણેશાય નમઃ",
  "With the blessings of Lord Ganesha": "શ્રી ગણેશજીના આશીર્વાદથી",
  "Shubh Vivah": "શુભ વિવાહ", "Open Invitation": "આમંત્રણ ખોલો",
  "Scroll Down": "નીચે જુઓ", "Skip": "આગળ વધો",
  "You Are Invited To": "આપને પ્રેમભર્યું આમંત્રણ",
  "Celebrate Love": "પ્રેમના આ ઉજવણીમાં",
  "A celebration of two hearts": "બે હૃદયનો સુંદર સંગમ",
  "With love, we invite you": "સ્નેહપૂર્વક આપને આમંત્રિત કરીએ છીએ",
  "Our forever begins": "અમારા નવા જીવનનો આરંભ",
  "Enter our celebration": "અમારી ઉજવણીમાં પધારો",
  "The Wedding Invitation": "લગ્નનું આમંત્રણ",
  "With the divine blessings of": "દિવ્ય આશીર્વાદ સાથે",
  "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।": "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।",
  "निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥": "निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥",
  "Shri Chamunda Maa": "શ્રી ચામુંડા માં", "Shri Mahadev": "શ્રી મહાદેવ", "Shri Surapura Dada": "શ્રી સુરાપુરા દાદા",
  "Shri Khodiyar Mataji": "શ્રી ખોડીયાર માતાજી", "Shri Vishwakarma": "શ્રી વિશ્વકર્મા",
  "Smt. Jyotiben": "શ્રી જ્યોતિબેન", "Late Milanbhai Jayantilal Kareliya": "સ્વ. મિલનભાઈ જયંતિલાલ કારેલીયા",
  "Native of Mota Dadva · now in Surat": "મોટા દડવા નિવાસી (હાલ સુરત)",
  "Smt. Jignaben": "અ.સૌ. જીજ્ઞાબેન", "Shri Chimanbhai Jivrajbhai Parmar": "શ્રી ચિમનભાઈ જીવરાજભાઈ પરમાર",
  "Native of Madhiya · now in Surat": "માઢીયા નિવાસી (હાલ સુરત)",
  "Opposite Vedant Bungalows, Dukhiyana Darbar Road, Mota Varachha, Surat": "વેદાંત બંગ્લોઝની સામે, દુઃખીયાના દરબારવાળો રોડ, મોટા વરાછા, સુરત",
  "From C-41, Karma Anand, beside Vedant, Dukhiyana Darbar Road": "સી-૪૧, કર્માઆનંદ, વેદાંતની બાજુમાં, દુઃખિયાના દરબારવાળા રોડથી",
  "4:00 PM": "બપોરે ૪:૦૦ વાગ્યે", "Jaan Prasthan": "જાન પ્રસ્થાન",
  "The groom's wedding procession sets out for the venue with music and joy.": "વરરાજાની જાન હર્ષોલ્લાસ સાથે લગ્ન સ્થળ તરફ પ્રસ્થાન કરશે.",
  "This invitation reaches you digitally. Kindly accept it as our personal invitation and do join us with your heartfelt blessings.": "અમારા પરિવારના શુભ લગ્ન પ્રસંગનું આમંત્રણ ડિજિટલ રૂપે મોકલીએ છીએ, તો આ આમંત્રણને રૂબરૂ મળ્યા તુલ્ય સમજી અંતરના આશીર્વાદ આપવા જરૂરથી પધારશોજી.",
  "Until Two Souls Become One": "બે આત્માના મિલનને હવે",
  "Together With Their Families": "પરિવારના આશીર્વાદ સાથે",
  "request the honour of your presence at the wedding ceremony on": "લગ્ન સમારંભમાં આપની સ્નેહભરી ઉપસ્થિતિની અપેક્ષા સાથે",
  "Sunday": "રવિવાર", "Saturday": "શનિવાર", "Friday": "શુક્રવાર",
  "24th January 2027": "૨૪ જાન્યુઆરી ૨૦૨૭",
  "24 January 2027": "૨૪ જાન્યુઆરી ૨૦૨૭", "23 January 2027": "૨૩ જાન્યુઆરી ૨૦૨૭", "22 January 2027": "૨૨ જાન્યુઆરી ૨૦૨૭",
  "24 · 01 · 2027": "૨૪ · ૦૧ · ૨૦૨૭",
  "Crystal Palace Farm": "ક્રિસ્ટલ પેલેસ ફાર્મ", "At our residence": "અમારા નિવાસસ્થાને",
  "7:00 PM": "સાંજે ૭:૦૦ વાગ્યે", "7:30 AM": "સવારે ૭:૩૦ વાગ્યે", "3:00 PM": "બપોરે ૩:૦૦ વાગ્યે", "9:00 PM": "રાત્રે ૯:૦૦ વાગ્યે", "8:00 PM": "રાત્રે ૮:૦૦ વાગ્યે",
  "Geet Gunjan": "ગીત ગુંજન", "Mandap Muhurat & Ganesh Sthapana": "મંડપ મુહૂર્ત અને ગણેશ સ્થાપના",
  "Mamera": "મામેરું", "Ras Garba": "રાસ ગરબા", "Bhojan Samarambh": "ભોજન સમારંભ", "Hast Melap": "હસ્તમેળાપ",
  "Posh Sud Punam": "પોષ સુદ પૂનમ", "Posh Vad 1": "પોષ વદ ૧", "Posh Vad 2": "પોષ વદ ૨",
  "An evening of traditional wedding songs, music and blessings at home.": "પરંપરાગત લગ્નગીતો, સંગીત અને આશીર્વાદથી સજેલી સ્નેહભરી સાંજ.",
  "The mandap is consecrated and Lord Ganesha is invoked to bless the celebrations. You are warmly requested to grace the occasion.": "શ્રી ગણેશજીના આશીર્વાદ સાથે મંડપની શુભ સ્થાપના. આ શુભ પ્રસંગે પધારવા ભાવભર્યું આમંત્રણ.",
  "A cherished tradition of love, gifts and blessings from the maternal family.": "મોસાળ પક્ષના સ્નેહ, ભેટ અને આશીર્વાદની પરંપરાગત ઉજવણી.",
  "A night of garba, dandiya and joyful dancing with family and friends.": "પરિવાર અને મિત્રો સાથે ગરબા, દાંડિયા અને આનંદથી ભરપૂર રાત.",
  "The wedding feast. You are warmly requested to join us for dinner.": "લગ્નના શુભ પ્રસંગે ભોજન સમારંભમાં પધારવા સ્નેહભર્યું આમંત્રણ.",
  "The sacred joining of hands, as two souls are united in marriage.": "બે હૃદયને લગ્નના પવિત્ર બંધનમાં જોડતો શુભ હસ્તમેળાપ.",
  "Join Us in Celebration": "અમારી ખુશીમાં સહભાગી થાઓ", "The Celebrations": "માંગલિક પ્રસંગો", "Kindly Note": "ખાસ નોંધ",
  "The Groom To Be": "વરરાજા", "The Bride To Be": "વધૂ", "S/o": "સુપુત્ર", "D/o": "સુપુત્રી",
  "Name": "નામ", "Mother's name": "માતાનું નામ", "Father's name": "પિતાનું નામ",
  "to be announced": "વિગતો ટૂંક સમયમાં", "Native place — to be announced": "મૂળ વતન — વિગતો ટૂંક સમયમાં",
  "May all be happy and blessed": "સૌ સુખી અને આશીર્વાદિત રહે",
  "Eagerly Awaiting Your Presence": "દર્શનાભિલાષી", "With Love From Our Family": "અમારા પરિવાર તરફથી સ્નેહપૂર્વક",
  "Maternal Family": "મોસાળ પક્ષ", "Mosal Paksh": "મોસાળ પક્ષ", "Paternal Aunt & Uncle": "ફઈ – ફુવા", "Fai – Fuva": "ફઈ – ફુવા",
  "Nephews' Side": "ભાણેજ પક્ષ", "Bhanej Paksh": "ભાણેજ પક્ષ", "With Affection": "લી. સ્નેહાધિન", "Li. Snehadhin": "લી. સ્નેહાધિન",
  "Shri Jay Milanbhai Kareliya": "શ્રી જય મિલનભાઈ કારેલીયા", "Shri Yuvraj Rameshbhai Kareliya": "શ્રી યુવરાજ રમેશભાઈ કારેલીયા",
  "Shri Dev Ajaybhai Kareliya": "શ્રી દેવ અજયભાઈ કારેલીયા", "Bhumi Jaykumar Kareliya": "ભુમી જયકુમાર કારેલીયા", "Kum. Shreya Rameshbhai Kareliya": "કુ. શ્રેયા રમેશભાઈ કારેલીયા",
  "Shri Pravinbhai Manjibhai Vaghela": "શ્રી પ્રવિણભાઈ મનજીભાઈ વાઘેલા", "Shri Jigneshbhai Pravinbhai Vaghela": "શ્રી જીગ્નેશભાઈ પ્રવિણભાઈ વાઘેલા",
  "Shri Rupeshbhai Pravinbhai Vaghela": "શ્રી રૂપેશભાઈ પ્રવિણભાઈ વાઘેલા", "Shri Parth Jigneshbhai Vaghela": "શ્રી પાર્થ જીગ્નેશભાઈ વાઘેલા",
  "Smt. Ushaben Hasmukhlal Dodiya": "અ.સૌ. ઉષાબેન હસમુખલાલ ડોડિયા",
  "Shri Tarunbhai Hasmukhbhai Dodiya": "શ્રી તરૂણભાઈ હસમુખભાઈ ડોડિયા", "Shri Hardikbhai Hasmukhbhai Dodiya": "શ્રી હાર્દિકભાઈ હસમુખભાઈ ડોડિયા",
  "Late Chhotalal Karshanbhai Kareliya": "સ્વ. છોટાલાલ કરશનભાઈ કારેલીયા", "Late Shardaben Chhotalal Kareliya": "સ્વ. શારદાબેન છોટાલાલ કારેલીયા",
  "Late Ranchhodbhai Chhotalal Kareliya": "સ્વ. રણછોડભાઈ છોટાલાલ કારેલીયા", "Gan. Swa. Chandrikaben Ranchhodbhai Kareliya": "ગં.સ્વ. ચંદ્રિકાબેન રણછોડભાઈ કારેલીયા",
  "Shri Jayantilal Chhotalal Kareliya": "શ્રી જયંતિલાલ છોટાલાલ કારેલીયા", "Smt. Chandrikaben Jayantilal Kareliya": "અ.સૌ. ચંદ્રિકાબેન જયંતિલાલ કારેલીયા",
  "Gan. Swa. Jyotiben Milanbhai Kareliya": "ગં.સ્વ. જ્યોતિબેન મિલનભાઈ કારેલીયા",
  "Shri Rameshbhai Jayantilal Kareliya": "શ્રી રમેશભાઈ જયંતિલાલ કારેલીયા", "Smt. Jalpaben Rameshbhai Kareliya": "અ.સૌ. જલ્પાબેન રમેશભાઈ કારેલીયા",
  "Shri Ajaybhai Ranchhodbhai Kareliya": "શ્રી અજયભાઈ રણછોડભાઈ કારેલીયા", "Smt. Jyotiben Ajaybhai Kareliya": "અ.સૌ. જ્યોતિબેન અજયભાઈ કારેલીયા",
  "Shri Rahulbhai Ranchhodbhai Kareliya": "શ્રી રાહુલભાઈ રણછોડભાઈ કારેલીયા",
  "Tahuko · A Sweet Little Call": "ટહુકો",
  "Your arrival will fill the flowers with fragrance,": "થશે આપનું આગમન તો ફૂલોમાં સુગંધ પુરાઈ જશે,",
  "and birds will soar with joy across the high skies;": "ઊંચેરા આભમાં ખુશીથી પક્ષીઓ લહેરાઈ જશે,",
  "do grace our dear brother's wedding,": "આપ પધારશો અમારા ભાઈના લગ્નમાં",
  "and our hearts will overflow with happiness.": "તો ખુશીથી હૈયું હરખાઈ જશે.....",
  "Shreya, Yuvraj, Dev, Rajvi, Devangi, Dhyani, Miha, Parth, Shivansh": "શ્રેયા, યુવરાજ, દેવ, રાજવી, દેવાંગી, ધ્યાનિ, મિહા, પાર્થ, શિવાંશ",
  "Moments to Treasure": "યાદોના અમૂલ્ય પળો", "Gallery": "અમારી યાદો",
  "Pratham and Khushali embracing by the water": "જળકિનારે એકબીજાને ભેટતા પ્રથમ અને ખુશાલી",
  "Pratham and Khushali by the lakeside": "તળાવના કિનારે પ્રથમ અને ખુશાલી",
  "Pratham and Khushali among the palace domes": "મહેલના ગુંબજો વચ્ચે પ્રથમ અને ખુશાલી",
  "Pratham and Khushali beneath carved stone pillars": "કોતરણીવાળા સ્તંભો વચ્ચે પ્રથમ અને ખુશાલી",
  "Pratham and Khushali strolling through the old city lanes": "જૂના શહેરની ગલીઓમાં ફરતા પ્રથમ અને ખુશાલી",
  "Pratham and Khushali with a vintage van at dusk": "સંધ્યા સમયે જૂની વાન સાથે પ્રથમ અને ખુશાલી",
  "Pratham and Khushali on a hilltop": "ટેકરીની ટોચ પર પ્રથમ અને ખુશાલી",
  "Pratham and Khushali sharing a quiet moment": "પ્રથમ અને ખુશાલીની શાંત, પ્રેમભરી પળ",
  "Play music": "સંગીત ચાલુ કરો", "Pause music": "સંગીત બંધ કરો",
  "Enlarge": "મોટું જુઓ", "Previous photo": "અગાઉનો ફોટો", "Next photo": "આગળનો ફોટો", "Photo": "ફોટો", "of": "માંથી",
  "Please Join Us": "અવશ્ય પધારશો", "With the blessings of our families and elders,": "પરિવાર અને વડીલોના આશીર્વાદ સાથે,", "we invite you to celebrate with us": "અમારી ઉજવણીમાં પધારવા સ્નેહભર્યું આમંત્રણ",
  "Your presence will make our day even more special. We cannot wait to celebrate with you.": "આપની ઉપસ્થિતિ આ દિવસને વધુ ખાસ બનાવશે. આપની સાથે ઉજવણી કરવા અમે આતુર છીએ.",
  "Find Your Way to Us": "શુભ પ્રસંગનું સ્થળ", "Full address — to be announced": "સંપૂર્ણ સરનામું — વિગતો ટૂંક સમયમાં", "Tap below to open the venue in Google Maps and start your journey.": "સ્થળનું નકશામાં સ્થાન અને માર્ગ જોવા નીચે ક્લિક કરો.", "Get Directions": "માર્ગ જુઓ",
  "With Love & Gratitude": "પ્રેમ અને કૃતજ્ઞતા સાથે", "Thank you for being part of our story. Your blessings and presence are the greatest gift of all.": "અમારી જીવનયાત્રામાં સહભાગી થવા બદલ આભાર. આપના આશીર્વાદ અને ઉપસ્થિતિ જ અમારા માટે સૌથી મોટી ભેટ છે.", "Shubham Bhavatu · May all be auspicious": "શુભમ્ ભવતુ · સર્વનું મંગલ થાય",
  "days": "દિવસ", "hours": "કલાક", "minutes": "મિનિટ", "seconds": "સેકન્ડ", "The auspicious day is here": "શુભ દિવસ આવી ગયો છે", "Time until the wedding": "લગ્ન સુધીનો સમય",
  "✦  SCRATCH TO REVEAL  ✦": "✦  તારીખ જોવા ઘસો  ✦", "· Save the Date ·": "· તારીખ યાદ રાખશો ·", "· Keep Going ·": "· થોડું વધુ ઘસો ·", "· Scratch ·": "· અહીં ઘસો ·", "Add to Calendar": "કેલેન્ડરમાં ઉમેરો", "or tap here to reveal the date": "અથવા તારીખ જોવા અહીં ક્લિક કરો",
};

export function translateInvitation(text: string, language: InvitationLanguage): string {
  return language === "gu" ? (gujarati[text] ?? text) : text;
}

export function localizeInvitation<T>(value: T, language: InvitationLanguage): T {
  if (typeof value === "string") return translateInvitation(value, language) as T;
  if (Array.isArray(value)) return value.map((item) => localizeInvitation(item, language)) as T;
  if (value !== null && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, localizeInvitation(item, language)])) as T;
  }
  return value;
}
