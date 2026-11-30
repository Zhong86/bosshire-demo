// Site-wide settings and the sector / service lists used by the navbar, pages and sitemap.

export const DOMAIN = "https://www.green-cold.co.id";
export const PHONE_DISPLAY = "(0267) 845 9250";
export const PHONE_TEL = "+622678459250";
export const WA = "622678459250";
export const EMAIL = "marketing@greencold.co.id"; // Office 1 Karawang
export const EMAIL_PIK = "ptgreencold.id@gmail.com"; // Office 2 PIK
// Logo, header photo and footer map are the live site's own files. Once deployed on
// green-cold.co.id (or copied into /public/img) this can become "/img".
export const IMG = "https://www.green-cold.co.id/img";
export const UPDATED = "2026-11-30";

export type Sector = { slug: string; name: string; description: string };
export type Service = { slug: string; name: string; description: string; scope: string[] };

export const SECTORS: Sector[] = [
  {
    "slug": "data-centres",
    "name": "Data Centres",
    "description": "Chilled-water plant, CRAH/CRAC, containment and monitoring for white space."
  },
  {
    "slug": "pharmaceutical-manufacturing",
    "name": "Pharmaceutical Manufacturing",
    "description": "GMP cleanrooms, HVAC with pressure cascades, validation support."
  },
  {
    "slug": "food-manufacturing",
    "name": "Food Manufacturing",
    "description": "Cold storage, blast freezing, hygienic panels and process cooling."
  },
  {
    "slug": "industrial-electronics",
    "name": "Electronics & Industrial",
    "description": "Whole-factory MEP for electronics, optical fibre and assembly plants."
  }
];

// Each system becomes one section of /services/; "scope" is its "What it covers" list.
export const SERVICES: Service[] = [
  {
    "slug": "hvac-chilled-water",
    "name": "HVAC & Chilled Water",
    "description": "Central chiller plant, AHUs, ducting, balancing.",
    "scope": [
      "Central chilled-water plant",
      "Air handling units and ducting",
      "Precision cooling",
      "Testing, balancing and commissioning"
    ]
  },
  {
    "slug": "cleanroom-systems",
    "name": "Cleanroom Systems",
    "description": "ISO-classified rooms, panels, filtration, pressure control.",
    "scope": [
      "Cleanroom panels, doors and ceilings",
      "HEPA filtration",
      "Pressure cascade control",
      "Electronics, pharmaceutical and food cleanrooms"
    ]
  },
  {
    "slug": "refrigeration-cold-storage",
    "name": "Refrigeration & Cold Storage",
    "description": "Cold rooms, freezers, low-temperature refrigeration units.",
    "scope": [
      "Cold rooms and freezers",
      "Low-temperature refrigeration units",
      "Insulated panel enclosures",
      "Temperature control"
    ]
  },
  {
    "slug": "electrical-plumbing",
    "name": "Electrical & Plumbing",
    "description": "Power distribution, lighting, process and utility piping.",
    "scope": [
      "Power distribution",
      "Lighting",
      "Process and utility piping",
      "Industrial equipment installation"
    ]
  },
  {
    "slug": "monitoring-systems",
    "name": "Central Monitoring Systems",
    "description": "BMS / EMS for temperature, humidity and pressure.",
    "scope": [
      "Central monitoring of temperature, humidity and pressure",
      "Alarms and trend logging",
      "Plant and room status"
    ]
  },
  {
    "slug": "panels-ducting-manufacturing",
    "name": "Panels & Ducting (own factory)",
    "description": "Sandwich panels and ducting made in Karawang (TKDN certified).",
    "scope": [
      "Sandwich panels: EPS, rock wool, glass wool, PU",
      "Air ducting",
      "Insulated roofing",
      "Made in our Karawang factory (TKDN certified panels)"
    ]
  }
];

// Systems used in each sector, in the order shown on the sector page.
export const SECTOR_SYSTEMS: Record<string, string[]> = {
  "data-centres": [
    "hvac-chilled-water",
    "monitoring-systems",
    "electrical-plumbing"
  ],
  "pharmaceutical-manufacturing": [
    "cleanroom-systems",
    "hvac-chilled-water",
    "monitoring-systems",
    "panels-ducting-manufacturing"
  ],
  "food-manufacturing": [
    "refrigeration-cold-storage",
    "panels-ducting-manufacturing",
    "monitoring-systems",
    "electrical-plumbing"
  ],
  "industrial-electronics": [
    "hvac-chilled-water",
    "cleanroom-systems",
    "electrical-plumbing",
    "panels-ducting-manufacturing"
  ]
};

export const SECTOR_ICONS: Record<string, string> = {
  "data-centres": "fa-server",
  "pharmaceutical-manufacturing": "fa-flask",
  "food-manufacturing": "fa-snowflake",
  "industrial-electronics": "fa-industry",
  "healthcare": "fa-hospital"
};

// Passport filter chips: healthcare is passport-only (no sector page yet).
export const FILTERS: [string, string][] = [
  ["all", "All sectors"],
  ...SECTORS.map((s): [string, string] => [s.slug, s.name]),
  ["healthcare", "Healthcare"],
];
export const SECTOR_NAME: Record<string, string> = Object.fromEntries(FILTERS);

export const DISCLOSURE: Record<string, { cls: string; label: string }> = {
  L2: { cls: "tag-l2", label: "L2 · Named" },
  L1: { cls: "tag-l1", label: "L1 · Sector only" },
  L0: { cls: "tag-l0", label: "L0 · Anonymised" },
};
