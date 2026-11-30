// Page text for the sector pages and the Services page.
//
// SAMPLE CONTENT: written to fill the layout. Figures under "targets" are general industry
// reference values, not Green Cold project results. Have engineering review every line, then
// set CONTENT_IS_SAMPLE to false to remove the "sample content" notice from the pages.
export const CONTENT_IS_SAMPLE = true;

export type SectorContent = {
  intro: string;
  needs: { title: string; text: string }[];
  targets: { value: string; label: string }[];
  faq: { q: string; a: string }[];
};

export type ServiceContent = {
  intro: string;
  parameters: string[];
  deliverables: string[];
};

// The one-stop process shown at the top of the Services page (from the current company site).
export const PROCESS = [
  { step: "Consultation", text: "Site visit, requirements and budget" },
  { step: "Design", text: "Load calculations, layouts and equipment selection" },
  { step: "Installation", text: "Factory-made panels and ducting, installed by our own crews" },
  { step: "Commissioning", text: "Testing, balancing and handover documents" },
  { step: "Maintenance", text: "Training and after-sales service" },
];

export const SECTOR_CONTENT: Record<string, SectorContent> = {
  "data-centres": {
    intro:
      "Data halls run around the clock, so cooling, power and monitoring have to be built for maintenance without shutdown. We plan the mechanical and electrical works around the redundancy target and the operator's live operations.",
    needs: [
      { title: "Redundancy you can maintain", text: "N+1 or 2N cooling plant, so any one unit can be serviced without losing capacity." },
      { title: "Work around live operations", text: "Phased installation and cut-overs planned with the operator's change windows and method statements." },
      { title: "Evidence for pre-qualification", text: "Comparable project records, test results and sign-offs a consultant can check before the tender." },
      { title: "Monitoring from day one", text: "Temperature, humidity and plant status visible to the operator from handover." },
    ],
    targets: [
      { value: "18–27 °C", label: "Recommended IT inlet air temperature (ASHRAE)" },
      { value: "N+1 / 2N", label: "Common cooling redundancy levels" },
      { value: "24/7", label: "Operation, so maintenance happens without shutdown" },
    ],
    faq: [
      { q: "Can you work inside a live facility?", a: "Work is planned in phases, with method statements and cut-over times agreed with the operator before anything starts." },
      { q: "Can we see comparable projects?", a: "See the Project Passports on this page. Where a client does not allow publication, details are shared under NDA during pre-qualification." },
      { q: "Do you supply the cooling equipment?", a: "We select and install chillers, pumps and precision cooling units to the design, and can work with equipment the client has already chosen." },
    ],
  },
  "pharmaceutical-manufacturing": {
    intro:
      "Pharmaceutical areas are judged on cleanliness grade, pressure cascade and documented testing. We build the room envelope, air handling and monitoring as one system so the rooms hold their specification at handover.",
    needs: [
      { title: "The right cleanliness grade", text: "Rooms designed for the GMP grade of each process, from Grade D support areas to Grade A/B aseptic zones." },
      { title: "A stable pressure cascade", text: "Air moves from cleaner to less clean areas, with pressure held between rooms and doors." },
      { title: "Test records for qualification", text: "Airflow, pressure and particle test results handed over to support the client's qualification work." },
      { title: "Clean, sealed construction", text: "Flush cleanroom panels, sealed joints and materials that can be cleaned and disinfected." },
    ],
    targets: [
      { value: "Grade A–D", label: "EU GMP cleanroom grades" },
      { value: "10–15 Pa", label: "Typical pressure difference between adjacent grades" },
      { value: "HEPA", label: "Terminal filtration on clean supply air" },
    ],
    faq: [
      { q: "Do you handle the documentation?", a: "Test reports for airflow, pressure and particle counts are part of the handover package, to feed into the client's IQ/OQ." },
      { q: "Can you extend an existing GMP area?", a: "Yes, with work zones and temporary barriers planned so production areas keep their grade during construction." },
      { q: "Where are the panels made?", a: "Cleanroom panels are made in our own factory in Karawang, so sizes and lead times are under our control." },
    ],
  },
  "food-manufacturing": {
    intro:
      "Food plants need steady temperatures, hygienic surfaces and cold rooms that do not waste energy. We design and build cold storage, freezing and process cooling with insulated panels made in our own factory.",
    needs: [
      { title: "Steady temperatures", text: "Rooms that hold their set point through door openings, product loading and hot weather." },
      { title: "Hygienic surfaces", text: "Smooth, cleanable panels and details that keep water and dirt out of joints." },
      { title: "Fast pull-down", text: "Refrigeration sized for the product load, so new stock reaches temperature quickly." },
      { title: "Lower running cost", text: "Insulation thickness and equipment chosen for energy use, not just first cost." },
    ],
    targets: [
      { value: "−18 °C", label: "Frozen storage, or colder" },
      { value: "0–5 °C", label: "Typical chilled storage range" },
      { value: "−30 to −40 °C", label: "Typical blast freezer air temperature" },
    ],
    faq: [
      { q: "Can you build inside an existing building?", a: "Yes. Panel rooms are built as a self-contained box inside the existing structure, with insulated floors where needed." },
      { q: "Which panel core should we use?", a: "PU for the best insulation in cold and frozen rooms; rock wool where fire performance matters more. We advise per room." },
      { q: "Do you maintain the refrigeration?", a: "After-sales service and maintenance are available after handover." },
    ],
  },
  "industrial-electronics": {
    intro:
      "Electronics and industrial plants need whole-factory mechanical and electrical works delivered fast, with clean and stable conditions on the production floor. One contractor covers HVAC, cleanrooms, power and piping.",
    needs: [
      { title: "Whole-factory packages", text: "HVAC, cleanroom, electrical and piping works coordinated by one contractor." },
      { title: "Stable production conditions", text: "Controlled temperature, humidity and cleanliness for assembly and test areas." },
      { title: "Fast-track schedules", text: "New plants built to the production start date, with local manufacturing to shorten lead times." },
      { title: "Local content", text: "Sandwich panels with a TKDN certificate for projects with local-content requirements." },
    ],
    targets: [
      { value: "ISO 7–8", label: "Typical cleanroom class for electronics assembly" },
      { value: "TKDN", label: "Local content certificate for our sandwich panels" },
      { value: "1", label: "Contractor for mechanical, electrical and fit-out" },
    ],
    faq: [
      { q: "Can you take the whole MEP package?", a: "Yes: mechanical, electrical, cleanroom and fit-out works, directly for the owner or under a main contractor." },
      { q: "Can you work with a foreign head office's standards?", a: "Our team works with both national and international company projects and their specifications." },
      { q: "Can we see references?", a: "See the Project Passports on this page, including client evaluations that are already public." },
    ],
  },
};

export const SERVICE_CONTENT: Record<string, ServiceContent> = {
  "hvac-chilled-water": {
    intro: "Central chilled-water plant and air handling for factories, cleanrooms and data halls. We start from the actual cooling load of each area, then size the chillers, pumps, air handling units and ducting so the plant meets the load with the redundancy you need, without oversizing. Pipework and ductwork are routed around the building's structure and other services, and the ducting is made in our own factory. Before handover, every system is tested, adjusted and balanced so each room receives its design airflow and temperature, and your operators are trained to run the plant.",
    parameters: ["Cooling load (kW or TR)", "Redundancy (N, N+1, 2N)", "Chilled-water supply and return temperatures", "Room temperature and humidity", "Energy and space limits"],
    deliverables: ["Load calculation and design drawings", "Equipment selection", "Installation of plant, piping and ducting", "Testing, adjusting and balancing report", "O&M manuals and operator training"],
  },
  "cleanroom-systems": {
    intro: "Complete cleanrooms for electronics, pharmaceutical and food production, from the panel walls and ceilings to filtration and pressure control. Each room is designed for the cleanliness class or GMP grade of the process inside it, with an air change rate and pressure cascade that keep particles moving from clean areas to less clean ones. Wall and ceiling panels come from our own factory, so joints, doors and service openings can be sealed flush. At handover, filters are leak-tested and room pressures and particle counts are measured and recorded, giving your quality team the records it needs for qualification.",
    parameters: ["Cleanliness class or GMP grade", "Room areas and ceiling heights", "Pressure cascade between rooms", "Air changes per hour", "Temperature and humidity"],
    deliverables: ["Layout and airflow design", "Panel, door and ceiling installation", "HEPA filter installation and leak tests", "Pressure and particle count test reports", "Documents to support qualification"],
  },
  "refrigeration-cold-storage": {
    intro: "Cold rooms, freezers and low-temperature refrigeration units, from a single chiller room to a complete cold store. The refrigeration is sized for the real duty: how much product comes in, how warm it is, how fast it must reach temperature and how often the doors open. Rooms are built from insulated panels made in our own factory, with the core and thickness chosen for the room temperature and fire requirements, and with insulated floors where needed. Every room is pull-down tested to its set point before handover, and maintenance can continue afterwards.",
    parameters: ["Room temperature", "Room volume and product load", "Pull-down time", "Door traffic", "Available power"],
    deliverables: ["Room and refrigeration design", "Insulated panel room build", "Refrigeration installation", "Pull-down test record", "Maintenance plan"],
  },
  "electrical-plumbing": {
    intro: "Power distribution, lighting and utility piping for production buildings, installed by the same contractor as the mechanical works so routes, supports and shutdowns are coordinated rather than fought over on site. We work from the connected load of the equipment, including space for future expansion and any backup power the process needs. Process and utility piping (water, compressed air, drainage and gases) is installed alongside, with industrial equipment set in place and connected. Circuits and pipework are tested before energising or filling, and as-built drawings are handed over for your maintenance team.",
    parameters: ["Connected load and future expansion", "Backup power needs", "Utilities list (water, air, gas, drainage)", "Routing and access limits"],
    deliverables: ["Single-line diagrams and layouts", "Panel and cable installation", "Process and utility piping", "Test reports", "As-built drawings"],
  },
  "monitoring-systems": {
    intro: "Central monitoring of temperature, humidity, room pressure and plant status, so problems are seen before they affect production or stored product. We agree with you which points matter, what the alarm limits are, who should be alerted and how, and how long records must be kept. Sensors and controllers are installed with the HVAC, cleanroom or cold-room works and connected to one system with dashboards and alarm notifications. Sensors are checked against reference instruments at handover, and staff are trained to read trends and respond to alarms.",
    parameters: ["Points to monitor", "Alarm limits", "Who receives alarms, and how", "How long data is kept"],
    deliverables: ["Points list", "Sensor and controller installation", "Dashboards and alarms", "Sensor check records", "User training"],
  },
  "panels-ducting-manufacturing": {
    intro: "Sandwich panels, air ducting and insulated roofing made in our own factory in KIIC Karawang and installed by our own crews. Panels are produced with EPS, rock wool, glass wool or PU cores in the thickness each wall, ceiling or roof needs, and cut to the project's shop drawings so less work is left for site. Making them locally keeps sizes, quantities and delivery dates under our control and shortens lead times compared with imported panels. Our sandwich panels carry a TKDN local-content certificate for projects with local-content requirements.",
    parameters: ["Panel core (EPS, rock wool, glass wool, PU)", "Panel thickness", "Fire and hygiene requirements", "Quantities and delivery schedule"],
    deliverables: ["Shop drawings", "Production in Karawang", "Delivery to site", "Installation", "TKDN certificate for sandwich panels"],
  },
};
