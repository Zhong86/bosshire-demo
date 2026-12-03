// Placeholder assistant for the chat widget: canned answers picked by keyword, so the UI can be
// built and reviewed before a real model is connected. Swap getDummyReply() for an API call later.

type Rule = { match: RegExp; reply: string };

const RULES: Rule[] = [
  {
    match: /data ?cent|data ?center|colocation|server|crah|white ?space/i,
    reply:
      "For data centres we cover chilled-water plant, precision cooling, monitoring and electrical works, built around N+1 or 2N redundancy.\n\n- See the [Data Centres page](/sectors/data-centres/)\n- Example record: [Entry #DC-04](/credentials/dc-04/)\n\nComparable project details are shared under NDA during pre-qualification.",
  },
  {
    match: /pharma|gmp|cleanroom|clean room|hepa|grade [a-d]/i,
    reply:
      "We build complete cleanrooms: panels, ceilings, HEPA filtration and pressure control, with test records for your qualification.\n\n- [Pharma Manufacturing](/sectors/pharmaceutical-manufacturing/)\n- [Cleanroom Systems](/services/#cleanroom-systems)",
  },
  {
    match: /food|cold ?stor|freez|chiller room|refrigerat|cold room/i,
    reply:
      "For food plants we design and build cold rooms, freezers and refrigeration, using insulated panels made in our Karawang factory.\n\n- [Food Manufacturing](/sectors/food-manufacturing/)\n- [Refrigeration & Cold Storage](/services/#refrigeration-cold-storage)",
  },
  {
    match: /electronic|factory|fit-?out|oppo|mcquay|yofc|industrial/i,
    reply:
      "We deliver whole-factory MEP packages for electronics and industrial plants: HVAC, cleanrooms, electrical and fit-out.\n\nPublished records include [Entry #MF-01](/credentials/mf-01/), [Entry #MF-02](/credentials/mf-02/) and [Entry #MF-03](/credentials/mf-03/).",
  },
  {
    match: /passport|reference|experience|portfolio|project|track record/i,
    reply:
      "Every delivered project we can share has a **Project Passport**: sector, capacity, schedule and what is published.\n\nBrowse them all in the [Credentials page](/credentials/#passports). The full reference list is available under NDA.",
  },
  {
    match: /certif|tkdn|nib|iso|license|licence|sni/i,
    reply:
      "Our published certificates are the NIB business registration, the Sandwich Panel **TKDN** (local content) certificate and the sandwich panel test report.\n\nSee [Credentials](/credentials/#certificates).",
  },
  {
    match: /service|hvac|chilled|duct|panel|electric|plumb|monitor/i,
    reply:
      "We cover six systems: HVAC & chilled water, cleanrooms, refrigeration & cold storage, electrical & plumbing, central monitoring, and factory-made panels & ducting.\n\nAll on one page: [Services](/services/).",
  },
  {
    match: /price|cost|quote|quotation|budget|harga|penawaran|visit|survey|contact|call|whatsapp|email|hubungi/i,
    reply:
      "Prices depend on the system and site, so our team prepares a quotation after a short consultation.\n\n- WhatsApp: [+62 267 845 9250](https://wa.me/622678459250)\n- Email: [marketing@greencold.co.id](mailto:marketing@greencold.co.id)\n- [Contact page](/contact/)",
  },
  {
    match: /pre-?qual|tender|vendor list|consultant/i,
    reply:
      "For a tender or vendor list, our certificates and Project Passports are on the [Credentials page](/credentials/). For documents or references under NDA, [contact our team](/contact/).",
  },
  {
    match: /about|who are|company|founded|located|where|address|alamat/i,
    reply:
      "PT. Green Cold was founded in 2011. Our factory is in KIIC Karawang and our office is in PIK, Jakarta.\n\nMore on the [About page](/about/).",
  },
  {
    match: /^(hi|hello|hey|halo|hai|selamat|good (morning|afternoon|evening))\b/i,
    reply: "Hello! Ask me about our services, sectors or Project Passports.",
  },
];


const FALLBACK =
  "I don't have that detail yet. Our team can help: [WhatsApp](https://wa.me/622678459250), [email](mailto:marketing@greencold.co.id) or the [Contact page](/contact/).";

export const SUGGESTIONS = [
  "Do you have data centre references?",
  "What services do you offer?",
  "Which certificates do you have?"
];

export const WELCOME =
  "Hi, I'm Greenie, Green Cold's assistant. I can point you to our services, sectors and Project Passports.";

export function getDummyReply(text: string): string {
  const rule = RULES.find((r) => r.match.test(text));
  if (rule) return rule.reply;
  return FALLBACK;
}
