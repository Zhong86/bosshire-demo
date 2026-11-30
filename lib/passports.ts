// Project Passport records. Edit this file and redeploy.
//
// A passport is a list of fields. Every field has a label and a one-sentence text; add any of
// these optional keys and the matching visual appears (see components/PassportField.tsx):
//
//   figures: [{ value: "~1,800", unit: "TR", label: "Chilled-water plant" }]   big numbers
//   bar:     { length: 16, unit: "weeks", start: "Start", end: "Finish" }     duration bar
//   checks:  [["Site photos", "no"], ["Schematic", "yes"]]                      what is published
//   tags:    ["Chilled water", "N+1"]                                           short labels
//   image:   { src: "/assets/diagrams/chw.svg", caption: "..." }               any picture
//
// Copy a passport or a field and change the text. Use null for unknown numbers ("TBC").
// sample: true marks example/template entries: noindex and left out of the sitemap.

export type Figure = { value: string | null; unit?: string; label?: string };
export type Bar = { length: number | null; unit?: string; start?: string; end?: string; note?: string };
export type Field = {
  label: string;
  text: string;
  figures?: Figure[];
  bar?: Bar;
  checks?: [string, string][];
  tags?: string[];
  image?: { src: string; caption?: string };
};
export type Passport = {
  id: string;
  title: string;
  sector: string;
  summary: string;
  disclosure: "L0" | "L1" | "L2";
  sample: boolean;
  keywords: string;
  fields: Field[];
};

export const PASSPORTS: Passport[] = [
  {
    "id": "DC-04",
    "title": "Colocation data centre chilled-water plant",
    "sector": "data-centres",
    "summary": "Chilled-water plant with N+1 redundancy and precision cooling control, commissioned in phases while the facility stayed live.",
    "disclosure": "L0",
    "sample": true,
    "fields": [
      {
        "label": "Sector",
        "text": "Data Centre (Commercial / Colocation Facility)",
        "tags": [
          "Data Centre",
          "Commercial",
          "Colocation"
        ]
      },
      {
        "label": "System Capacity",
        "text": "~1,800 TR Chilled Water Plant with N+1 redundancy and precision cooling control",
        "figures": [
          {
            "value": "~1,800",
            "unit": "TR",
            "label": "Chilled-water plant"
          },
          {
            "value": "N+1",
            "label": "Redundancy"
          }
        ],
        "tags": [
          "Precision cooling control"
        ]
      },
      {
        "label": "Schedule",
        "text": "16 weeks from commissioning to handover; executed in phases to avoid disrupting active operations",
        "bar": {
          "length": 16,
          "unit": "weeks",
          "start": "Commissioning",
          "end": "Handover",
          "note": "Phased around live operations"
        }
      },
      {
        "label": "Media & Confidentiality",
        "text": "Zero site photos or client name published; paired with a generic chilled-water loop schematic and redacted handover sign-off available upon consultant pre-qualification",
        "checks": [
          [
            "Site photos",
            "no"
          ],
          [
            "Client name",
            "no"
          ],
          [
            "Generic schematic",
            "yes"
          ],
          [
            "Handover sign-off",
            "Redacted, on pre-qualification"
          ]
        ],
        "image": {
          "src": "/assets/diagrams/chw.svg",
          "caption": "Generic chilled-water loop. Shows the system type, not the site."
        }
      }
    ],
    "keywords": "data centre data center colocation chilled water chiller tr n+1 redundancy precision cooling crah"
  },
  {
    "id": "HC-01",
    "title": "Emergency negative-pressure isolation wards",
    "sector": "healthcare",
    "summary": "Modular negative-pressure isolation wards added to three designated Jakarta hospitals during the 2020 pandemic response.",
    "disclosure": "L2",
    "sample": false,
    "fields": [
      {
        "label": "Sector",
        "text": "Healthcare (three designated COVID-19 referral hospitals, Jakarta)",
        "tags": [
          "Healthcare",
          "Hospital",
          "Jakarta"
        ]
      },
      {
        "label": "System Capacity",
        "text": "+82 negative-pressure isolation beds added across three hospitals",
        "figures": [
          {
            "value": "+82",
            "unit": "beds",
            "label": "Isolation beds"
          },
          {
            "value": "3",
            "unit": "hospitals",
            "label": "Sites"
          }
        ],
        "tags": [
          "Negative-pressure wards",
          "Modular construction"
        ]
      },
      {
        "label": "Schedule",
        "text": "Emergency programme completed April 2020; exact duration to be confirmed",
        "bar": {
          "length": null,
          "end": "Completed April 2020"
        }
      },
      {
        "label": "Media & Confidentiality",
        "text": "Public record (China News Service, 11 April 2020); hospital names not listed here; generic negative-pressure airflow diagram shown",
        "checks": [
          [
            "News photos",
            "yes"
          ],
          [
            "Hospital names",
            "no"
          ],
          [
            "Generic schematic",
            "yes"
          ],
          [
            "Handover documents",
            "To be confirmed"
          ]
        ],
        "image": {
          "src": "/assets/diagrams/negative.svg",
          "caption": "Generic negative-pressure airflow. Shows the system type, not the hospital."
        }
      }
    ],
    "keywords": "hospital covid negative pressure isolation ward modular ventilation jakarta 2020"
  },
  {
    "id": "MF-01",
    "title": "Intelligent manufacturing centre, Phase I",
    "sector": "industrial-electronics",
    "summary": "Mechanical, electrical and decoration (fit-out) package for Phase I of a consumer-electronics manufacturing centre.",
    "disclosure": "L2",
    "sample": false,
    "fields": [
      {
        "label": "Sector",
        "text": "Electronics & Industrial (OPPO Indonesia, consumer-electronics manufacturing)",
        "tags": [
          "Electronics",
          "Manufacturing"
        ]
      },
      {
        "label": "System Capacity",
        "text": "Mechanical, electrical and decoration works; capacity to be confirmed",
        "figures": [
          {
            "value": null,
            "label": "Capacity"
          }
        ],
        "tags": [
          "Mechanical",
          "Electrical",
          "Decoration / fit-out"
        ]
      },
      {
        "label": "Schedule",
        "text": "Schedule to be confirmed",
        "bar": {
          "length": null
        }
      },
      {
        "label": "Media & Confidentiality",
        "text": "Client named because its Contract Performance Evaluation is already public on green-cold.co.id; no project photos or schematic yet",
        "checks": [
          [
            "Site photos",
            "no"
          ],
          [
            "Client name",
            "yes"
          ],
          [
            "Contract Performance Evaluation",
            "yes"
          ]
        ]
      }
    ],
    "keywords": "oppo electronics smartphone factory mep mechanical electrical fit-out decoration phase i"
  },
  {
    "id": "MF-02",
    "title": "Optical fibre & cable production base",
    "sector": "industrial-electronics",
    "summary": "Works for the Indonesian production base of an optical fibre and cable manufacturer, recognised by a client letter of appreciation.",
    "disclosure": "L2",
    "sample": false,
    "fields": [
      {
        "label": "Sector",
        "text": "Electronics & Industrial (YOFC Optical Fiber and Cable Co., Ltd., Changxinsheng Indonesia)",
        "tags": [
          "Optical fibre",
          "Manufacturing"
        ]
      },
      {
        "label": "System Capacity",
        "text": "Scope and capacity to be confirmed",
        "figures": [
          {
            "value": null,
            "label": "Capacity"
          }
        ]
      },
      {
        "label": "Schedule",
        "text": "Schedule to be confirmed",
        "bar": {
          "length": null
        }
      },
      {
        "label": "Media & Confidentiality",
        "text": "Client named because its Letter of Appreciation is already public on green-cold.co.id; no project photos or schematic yet",
        "checks": [
          [
            "Site photos",
            "no"
          ],
          [
            "Client name",
            "yes"
          ],
          [
            "Letter of Appreciation",
            "yes"
          ]
        ]
      }
    ],
    "keywords": "yofc optical fibre fiber cable factory production base"
  },
  {
    "id": "MF-03",
    "title": "TF16 factory building: decoration general contracting",
    "sector": "industrial-electronics",
    "summary": "General contracting of building decoration (fit-out) works for an HVAC-equipment manufacturer's Indonesian factory.",
    "disclosure": "L2",
    "sample": false,
    "fields": [
      {
        "label": "Sector",
        "text": "Electronics & Industrial (Shenzhen McQuay Indonesia, HVAC-equipment factory)",
        "tags": [
          "HVAC equipment",
          "Manufacturing"
        ]
      },
      {
        "label": "System Capacity",
        "text": "Factory building decoration as general contractor; capacity to be confirmed",
        "figures": [
          {
            "value": null,
            "label": "Capacity"
          }
        ],
        "tags": [
          "Decoration / fit-out",
          "General contracting"
        ]
      },
      {
        "label": "Schedule",
        "text": "Schedule to be confirmed",
        "bar": {
          "length": null
        }
      },
      {
        "label": "Media & Confidentiality",
        "text": "Client named because its Contract Performance Evaluation is already public on green-cold.co.id; no project photos or schematic yet",
        "checks": [
          [
            "Site photos",
            "no"
          ],
          [
            "Client name",
            "yes"
          ],
          [
            "Contract Performance Evaluation",
            "yes"
          ]
        ]
      }
    ],
    "keywords": "mcquay hvac factory tf16 decoration general contracting fit-out"
  },
  {
    "id": "PH-01",
    "title": "Pharmaceutical cleanroom and HVAC",
    "sector": "pharmaceutical-manufacturing",
    "summary": "Template: cleanroom area, grade and pressure cascade for a pharmaceutical plant.",
    "disclosure": "L0",
    "sample": true,
    "fields": [
      {
        "label": "Sector",
        "text": "Pharmaceutical Manufacturing ([facility type])"
      },
      {
        "label": "System Capacity",
        "text": "[Cleanroom area m², GMP grade, air changes per hour]",
        "figures": [
          {
            "value": null,
            "label": "Cleanroom area (m²)"
          },
          {
            "value": null,
            "label": "GMP grade"
          },
          {
            "value": null,
            "label": "Air changes per hour"
          }
        ]
      },
      {
        "label": "Schedule",
        "text": "[N weeks from installation to handover]",
        "bar": {
          "length": null,
          "start": "Installation",
          "end": "Handover"
        }
      },
      {
        "label": "Media & Confidentiality",
        "text": "[What is and is not published for this project]",
        "checks": [
          [
            "Site photos",
            "no"
          ],
          [
            "Client name",
            "no"
          ],
          [
            "Generic schematic",
            "yes"
          ],
          [
            "Qualification documents",
            "Redacted, on pre-qualification"
          ]
        ],
        "image": {
          "src": "/assets/diagrams/cleanroom.svg",
          "caption": "Generic pressure cascade. Shows the system type, not the plant."
        }
      }
    ],
    "keywords": "pharmaceutical pharma cleanroom gmp hvac hepa pressure cascade validation"
  },
  {
    "id": "FD-01",
    "title": "Food plant cold storage",
    "sector": "food-manufacturing",
    "summary": "Template: room volume, design temperature and refrigeration capacity for a food plant.",
    "disclosure": "L0",
    "sample": true,
    "fields": [
      {
        "label": "Sector",
        "text": "Food Manufacturing ([facility type])"
      },
      {
        "label": "System Capacity",
        "text": "[Room volume m³, design temperature °C, refrigeration kW]",
        "figures": [
          {
            "value": null,
            "label": "Room volume (m³)"
          },
          {
            "value": null,
            "label": "Design temperature (°C)"
          },
          {
            "value": null,
            "label": "Refrigeration (kW)"
          }
        ]
      },
      {
        "label": "Schedule",
        "text": "[N weeks from installation to handover]",
        "bar": {
          "length": null,
          "start": "Installation",
          "end": "Handover"
        }
      },
      {
        "label": "Media & Confidentiality",
        "text": "[What is and is not published for this project]",
        "checks": [
          [
            "Site photos",
            "no"
          ],
          [
            "Client name",
            "no"
          ],
          [
            "Generic schematic",
            "yes"
          ],
          [
            "Handover sign-off",
            "Redacted, on pre-qualification"
          ]
        ],
        "image": {
          "src": "/assets/diagrams/coldroom.svg",
          "caption": "Generic refrigeration loop. Shows the system type, not the plant."
        }
      }
    ],
    "keywords": "food cold storage freezer blast freezing refrigeration panel cold room"
  }
];
