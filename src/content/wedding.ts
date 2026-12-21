import opening from "@/assets/opening.jpg.asset.json";
import temple from "@/assets/temple.jpg.asset.json";
import corridor from "@/assets/corridor.jpg.asset.json";
import ganesha from "@/assets/ganesha.jpg.asset.json";
import openingWide from "@/assets/opening-wide.jpg.asset.json";
import templeWide from "@/assets/temple-wide.jpg.asset.json";
import corridorWide from "@/assets/corridor-wide.jpg.asset.json";
import ganeshaWide from "@/assets/ganesha-wide.jpg.asset.json";
import entranceVideo from "@/assets/ram-temple-opening-4k.mp4.asset.json";
import entrancePoster from "@/assets/temple-opening-clear.jpg.asset.json";
import invitationGanpati from "@/assets/ganpati-invitation.png.asset.json";
import entranceFinal from "@/assets/ram-temple-final.jpg.asset.json";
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
  entranceVideo: entranceVideo.url,
  entrancePoster: entrancePoster.url,
  entranceFinal: entranceFinal.url,
  invitationGanpati: invitationGanpati.url,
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

export type InvitationLanguage = "gu" | "en";
export const defaultLanguage: InvitationLanguage = "gu";

/** Gujarati renderings of the supplied details and invitation copy. */
export const gujarati: Record<string, string> = {
  "Pratham": "પ્રથમ", "Khushi": "ખુશી",
  "Pratham Milanbhai Kareliya": "પ્રથમ મિલનભાઈ કરેલિયા",
  "Khushi Chimanbhai Parmar": "ખુશી ચીમનભાઈ પરમાર",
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
  "O Lord of the curved trunk and mighty form,": "હે વક્રતુંડ અને મહાકાય ગણેશજી,",
  "radiant as a million suns,": "કરોડો સૂર્ય સમાન તેજસ્વી પ્રભુ,",
  "bless all our endeavours, always, to be free of obstacles.": "અમારા સર્વ કાર્યો હંમેશાં નિર્વિઘ્ન પૂર્ણ થાય તેવા આશીર્વાદ આપો.",
  "Shri Khodiyar Maa": "શ્રી ખોડિયાર મા", "Shri Khetaliya Dada": "શ્રી ખેતલિયા દાદા",
  "Shri Brahmani Maa": "શ્રી બ્રહ્માણી મા", "Shri Sikotar Maa": "શ્રી સિકોતર મા",
  "Shri Surapura Pujdada": "શ્રી સુરાપુરા પૂજદાદા",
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
  "Mamera": "મામેરું", "Ras Garba": "રાસ ગરબા", "Jaan Aagman": "જાન આગમન", "Bhojan Samarambh": "ભોજન સમારંભ", "Hast Melap": "હસ્તમેળાપ",
  "Posh Sud Punam": "પોષ સુદ પૂનમ", "Posh Vad 1": "પોષ વદ ૧", "Posh Vad 2": "પોષ વદ ૨",
  "An evening of traditional wedding songs, music and blessings at home.": "પરંપરાગત લગ્નગીતો, સંગીત અને આશીર્વાદથી સજેલી સ્નેહભરી સાંજ.",
  "The mandap is consecrated and Lord Ganesha is invoked to bless the celebrations. You are warmly requested to grace the occasion.": "શ્રી ગણેશજીના આશીર્વાદ સાથે મંડપની શુભ સ્થાપના. આ શુભ પ્રસંગે પધારવા ભાવભર્યું આમંત્રણ.",
  "A cherished tradition of love, gifts and blessings from the maternal family.": "મોસાળ પક્ષના સ્નેહ, ભેટ અને આશીર્વાદની પરંપરાગત ઉજવણી.",
  "A night of garba, dandiya and joyful dancing with family and friends.": "પરિવાર અને મિત્રો સાથે ગરબા, દાંડિયા અને આનંદથી ભરપૂર રાત.",
  "The groom's wedding procession arrives and is welcomed with honour.": "વરરાજાની જાનનું હર્ષ અને સન્માનપૂર્વક સ્વાગત.",
  "The wedding feast. You are warmly requested to join us for dinner.": "લગ્નના શુભ પ્રસંગે ભોજન સમારંભમાં પધારવા સ્નેહભર્યું આમંત્રણ.",
  "The sacred joining of hands, as two souls are united in marriage.": "બે હૃદયને લગ્નના પવિત્ર બંધનમાં જોડતો શુભ હસ્તમેળાપ.",
  "The Aanu ceremony will be held together with the wedding.": "આણું લગ્ન સાથે જ યોજાશે.",
  "The custom of gifting utensils (Vasan) has been discontinued.": "વાસણ આપવાનો રિવાજ બંધ રાખેલ છે.",
  "Join Us in Celebration": "અમારી ખુશીમાં સહભાગી થાઓ", "The Celebrations": "માંગલિક અવસરો", "Kindly Note": "ખાસ નોંધ",
  "The Groom To Be": "વરરાજા", "The Bride To Be": "વધૂ", "S/o": "સુપુત્ર", "D/o": "સુપુત્રી",
  "Name": "નામ", "Mother's name": "માતાનું નામ", "Father's name": "પિતાનું નામ",
  "to be announced": "વિગતો ટૂંક સમયમાં", "Native place — to be announced": "મૂળ વતન — વિગતો ટૂંક સમયમાં",
  "May all be happy and blessed": "સૌ સુખી અને આશીર્વાદિત રહે",
  "Eagerly Awaiting Your Presence": "દર્શનાભિલાષી", "With Love From Our Family": "અમારા પરિવાર તરફથી સ્નેહપૂર્વક",
  "Maternal Family": "મોસાળ પક્ષ", "Mosal Paksh": "મોસાળ પક્ષ", "Sisters & Brothers-in-law": "બેન – બનેવી", "Ben – Banevi": "બેન – બનેવી",
  "Son-in-law's Family": "જમાઈ પક્ષ", "Jamai Paksh": "જમાઈ પક્ષ", "Nephew's Side": "ભાણેજ પક્ષ", "Bhanej Paksh": "ભાણેજ પક્ષ",
  "Shri Kaushil Chimanbhai Parmar": "શ્રી કૌશિલ ચીમનભાઈ પરમાર",
  "Shri Ravi Bharatbhai Parmar": "શ્રી રવિ ભરતભાઈ પરમાર", "Smt. Mohita Ravi Parmar": "શ્રીમતી મોહિતા રવિ પરમાર",
  "Shri Karan Bharatbhai Parmar": "શ્રી કરણ ભરતભાઈ પરમાર", "Shri Rutvik Bharatbhai Parmar": "શ્રી ઋત્વિક ભરતભાઈ પરમાર", "Smt. Khushi Rutvik Parmar": "શ્રીમતી ખુશી ઋત્વિક પરમાર",
  "Shri Daksh Prakashbhai Parmar": "શ્રી દક્ષ પ્રકાશભાઈ પરમાર", "Kum. Urvi Prakashbhai Parmar": "કુ. ઉર્વી પ્રકાશભાઈ પરમાર", "Shri Riyansh Ravibhai Parmar": "શ્રી રિયાંશ રવિભાઈ પરમાર",
  "Shri Babubhai Chimanbhai Harsora": "શ્રી બાબુભાઈ ચીમનભાઈ હરસોરા", "Shri Rajeshbhai Babubhai Harsora": "શ્રી રાજેશભાઈ બાબુભાઈ હરસોરા", "Shri Meet Rajeshbhai Harsora": "શ્રી મીત રાજેશભાઈ હરસોરા", "Shri Kantibhai Chimanbhai Harsora": "શ્રી કાંતિભાઈ ચીમનભાઈ હરસોરા", "Shri Jagdishbhai Chimanbhai Harsora": "શ્રી જગદીશભાઈ ચીમનભાઈ હરસોરા",
  "Gan. Swa. Ramaben Bharatkumar Panchal (Ahmedabad)": "ગં. સ્વ. રમાબેન ભરતકુમાર પંચાલ (અમદાવાદ)", "Gan. Swa. Manjulaben Maheshkumar Solanki (Vadodara)": "ગં. સ્વ. મંજુલાબેન મહેશકુમાર સોલંકી (વડોદરા)",
  "Smt. Avniben Kaushalkumar Makwana": "શ્રીમતી અવનીબેન કૌશલકુમાર મકવાણા", "Shri Vivaan Kaushalkumar Makwana": "શ્રી વિવાન કૌશલકુમાર મકવાણા",
  "Tahuko · A Sweet Little Call": "ટહુકો · નાનકડી પ્રેમભરી વિનંતી",
  "I am little Vivaan, bringing a message of love,": "હું નાનકડો વિવાન, લાવ્યો છું પ્રેમનો સંદેશ,",
  "do come, dear guests, to my beloved Masi's wedding!": "મારી વહાલી માસીના લગ્નમાં જરૂર પધારજો!",
  "I am little Riyansh, with the sweetest words to say,": "હું નાનકડો રિયાંશ, કરું છું મીઠી વિનંતી,",
  "I invite you all to my beloved Fai's wedding!": "મારી વહાલી ફઈના લગ્નમાં સૌ જરૂર પધારજો!",
  "Moments to Treasure": "યાદોના અમૂલ્ય પળો", "Gallery": "અમારી યાદો",
  "Pratham and Khushi sharing a tender moment": "પ્રથમ અને ખુશીની પ્રેમભરી પળ",
  "Pratham and Khushi beneath carved stone pillars": "કોતરણીવાળા સ્તંભો વચ્ચે પ્રથમ અને ખુશી",
  "Pratham and Khushi together on stone steps": "પથ્થરનાં પગથિયાં પર પ્રથમ અને ખુશી",
  "Pratham and Khushi dancing beside the water": "જળકિનારે નૃત્ય કરતા પ્રથમ અને ખુશી",
  "Pratham and Khushi holding hands": "હાથમાં હાથ રાખતા પ્રથમ અને ખુશી",
  "Pratham and Khushi overlooking a fort at sunset": "સૂર્યાસ્ત સમયે કિલ્લા પાસે પ્રથમ અને ખુશી",
  "Enlarge": "મોટું જુઓ", "Previous photo": "અગાઉનો ફોટો", "Next photo": "આગળનો ફોટો", "Photo": "ફોટો", "of": "માંથી",
  "Kindly Respond": "આપનો પ્રતિભાવ જણાવશો", "RSVP": "આપની ઉપસ્થિતિ",
  "Your presence would make our celebration complete. Please let us know if you can join us.": "આપની ઉપસ્થિતિથી અમારી ઉજવણી પૂર્ણ થશે. આપ પધારી શકશો કે નહીં તે જણાવશો.",
  "Will you join us?": "શું આપ પધારશો?", "Joyfully Accept": "આનંદથી પધારીશું", "Can't wait to be there": "મળવા આતુર છીએ", "Regretfully Decline": "પધારી શકીશું નહીં", "Will be there in spirit": "અમારા આશીર્વાદ સાથે છે",
  "Your Name": "આપનું નામ", "Full name": "પૂરું નામ", "Phone (optional)": "ફોન (વૈકલ્પિક)", "Mobile number": "મોબાઇલ નંબર", "Number of Guests": "મહેમાનોની સંખ્યા", "Fewer guests": "મહેમાનો ઓછા કરો", "More guests": "મહેમાનો વધારો",
  "Message (optional)": "સંદેશ (વૈકલ્પિક)", "A little note for the couple": "યુગલ માટે સ્નેહભર્યો સંદેશ", "Sending": "મોકલી રહ્યા છીએ", "Send RSVP": "પ્રતિભાવ મોકલો", "Thank you,": "આભાર,",
  "Your reply has reached us. We look forward to welcoming you with love.": "આપનો પ્રતિભાવ મળ્યો છે. આપનું સ્નેહપૂર્વક સ્વાગત કરવા અમે આતુર છીએ.",
  "Your reply has reached us. You will be missed, and your blessings mean the world to us.": "આપનો પ્રતિભાવ મળ્યો છે. આપની ખોટ વર્તાશે અને આપના આશીર્વાદ અમારા માટે અમૂલ્ય છે.",
  "Please enter your name": "કૃપા કરીને આપનું નામ લખો", "Name is too long": "નામ ખૂબ લાંબું છે", "Phone number is too long": "ફોન નંબર ખૂબ લાંબો છે", "Please enter a valid phone number": "કૃપા કરીને સાચો ફોન નંબર લખો", "Message is too long": "સંદેશ ખૂબ લાંબો છે", "Please tell us how many guests are coming": "કેટલા મહેમાનો પધારશે તે જણાવો", "At most 20 guests": "વધુમાં વધુ ૨૦ મહેમાનો",
  "Please choose a response": "કૃપા કરીને આપનો પ્રતિભાવ પસંદ કરો",
  "We could not save your reply just now. Please try again in a moment.": "હમણાં આપનો પ્રતિભાવ સાચવી શકાયો નથી. થોડી વારમાં ફરી પ્રયત્ન કરશો.",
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
