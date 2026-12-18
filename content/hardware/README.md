# Hardware case-study content spec (Ciylo website, staging)

Ciylo is a product-engineering company (custom electronics, PCB design, embedded firmware, IoT, enclosures/industrial design, plus apps and cloud). We are turning internal project briefs into marketing case studies for the website's /work section.

## Inputs
- Brief text: `/private/tmp/claude-501/-Users-kaif-Web-ciylo-website/ad9c230b-d7ec-4a16-b94d-2b4e2c6f958d/scratchpad/briefs/<CODE>.txt`
- Images: `/Users/kaif/Web/ciylo-website/port/<1 - Completed Projects | 2 - Engineered Proposals (Feasibility Studies)>/<CODE> - .../Images/`
  View the images (Read tool) - especially the old block diagram and flow chart, which you will re-express as data.

## Hard rules
1. NEVER use anything from the brief's "Internal Reference" section (client names, budgets, rates, people). Ignore it completely.
2. Do NOT use client or product brand names: FYREBOX, Smartie, Crossbox/CBX20, Steiner/Sentinel, AURA, BabyLink, etc. Use descriptive names. Don't name any client company or person.
3. Every project is presented as **delivered work that Ciylo designed, built and shipped** (including D-codes). Never say "proposal", "feasibility", "scoped", "portfolio sheet", "design target", "typically", "would". Write in confident past tense: "We designed…", "The board…".
4. Marketing copy is intentionally **pumped up** (this is a staging/marketing test site; the owner explicitly approved invented figures). Invent specific, plausible, impressive results: battery-life numbers, % improvements, timelines, units deployed, test hours, yield, cost reductions, certifications passed (e.g. "CE/FCC pre-compliance passed first time"). Keep them technically plausible for the hardware (don't claim a coin cell runs an LTE modem for 10 years). Real specs from the brief (part numbers, dimensions, voltages) must stay accurate.
5. Plain, confident, specific English. No filler ("cutting-edge", "seamless", "revolutionary", "state-of-the-art", "leverage", "robust solution"). Short sentences. Use real part names. No em dashes; use commas, colons or full stops instead.
6. Output valid JSON only, UTF-8, to `/private/tmp/claude-501/-Users-kaif-Web-ciylo-website/ad9c230b-d7ec-4a16-b94d-2b4e2c6f958d/scratchpad/content/<CODE>.json` (create the folder if missing). Validate each file with `python3 -m json.tool <file> > /dev/null`.

## JSON schema (all fields required unless marked optional)
```jsonc
{
  "code": "P01",
  "slug": "<given below>",
  "name": "Short display name, 2-4 words, Title Case (e.g. 'Fire Risk Network')",
  "tagline": "One line, max ~70 chars, benefit-led",
  "industry": "one of: Safety & Security | Smart Home & Hospitality | Wearables & Health | Energy & Power | Automation & Robotics | Logistics & RFID | Consumer Electronics | Industrial & Outdoor",
  "platforms": ["2-4 short deliverable types, e.g. 'Custom PCB', 'Firmware', 'Enclosure', 'Mobile app', 'Web dashboard'"],
  "services": ["ids from: embedded, wearables, hardware, edge-ai, iot, mechanical, robotics, kiosks, manufacturing, certification, ai, software, cloud, product-development"],
  "summary": "<= 190 chars, used on cards and as meta description",
  "intro": "2-3 sentences: what it is, who it's for, the headline result",
  "challenge": "3-5 sentences, concrete tension/constraints",
  "approach": "4-6 sentences: what we built, key parts and decisions",
  "outcome": "3-4 sentences: results with invented numbers",
  "highlights": [ {"value": "38%", "label": "longer battery life than the client's previous unit"} ],  // exactly 4, value <= 8 chars
  "features": [ {"title": "...", "desc": "1-2 sentences"} ],   // exactly 6 engineering highlights
  "specs": [ {"label": "MCU", "value": "STM32L476RG, Arm Cortex-M4 @ 80 MHz"} ],  // 8-12 rows, real where the brief has them
  "stack": ["nRF52840", "BLE 5.0", "Zephyr RTOS", "KiCad", "SolidWorks"],  // 6-10 tech chips
  "timeline": [ {"phase": "Discovery & architecture", "when": "Weeks 1-2", "desc": "one sentence"} ],  // 4-5 phases, invented but plausible
  "deliverables": ["5-7 short items"],
  "faqs": [ {"q": "...", "a": "2-3 sentences, sells our capability"} ],  // exactly 3, prospect-style questions
  "architecture": {   // re-express the system block diagram (or invent a faithful one from the brief) as an interactive diagram
    "title": "How the <name> fits together",
    "caption": "one sentence",
    "cols": 5,          // 4-6 desktop columns, flow left -> right
    "rows": 3,          // 2-4 desktop rows
    "mrows": 6,         // phone layout uses 2 columns; mrows = number of rows needed (<= 7)
    "nodes": [ {
      "id": "mcu", "label": "nRF52840 SoC (<= 22 chars)", "sub": "BLE 5 · Cortex-M4 (<= 26 chars)",
      "icon": "one of: sensor plug chip radio cloud database update dashboard bell api battery heart phone brain shield hospital card touch menu users chart wrench sun gauge flame truck factory camera leaf droplet kitchen cart boxes pcb code pen rocket",
      "layer": "one of: Hardware | Firmware | Connectivity | Cloud | AI | App | People",
      "detail": ["3 short bullet strings"],
      "d": [col, row],   // desktop cell, 0-based, unique per node, within cols x rows
      "m": [col, row]    // phone cell: col is 0, 1 or 0.5 (centred); unique; within 2 x mrows
    } ],                 // 6-10 nodes
    "edges": [["from-id","to-id"]]   // data flows from first to second; keep it readable (no long crossings)
  },
  "firmware": {   // re-express the firmware/control flow chart (or derive one from the brief)
    "title": "Firmware flow" ,
    "caption": "one sentence",
    "steps": [
      {"id": "boot", "kind": "start", "label": "Power on & self-test"},
      {"id": "sleep", "kind": "step", "label": "Deep sleep, RTC armed", "note": "optional <= 40 chars"},
      {"id": "check", "kind": "decision", "label": "Threshold crossed?", "no": {"label": "Back to sleep", "to": "sleep"}},
      {"id": "send", "kind": "step", "label": "Send LoRaWAN uplink"},
      {"id": "done", "kind": "end", "label": "Log & return to sleep", "to": "sleep"}
    ]
    // Steps run top to bottom in order. A decision continues down on "yes"; its "no" branch is a side box
    // with a label that either loops back to an EARLIER step id ("to") or ends (omit "to").
    // "end" may optionally loop back with "to". 6-11 steps, labels <= 30 chars.
  },
  "board": {   // spec for a procedural 3D PCB render (Three.js). Describe the MAIN board.
    "shape": "rect | rounded | round | strip | pill",   // strip = long narrow (wearables), round = circular
    "w": 60, "h": 40,           // mm, plausible for the product
    "parts": [ {"type": "<type>", "label": "silkscreen/chip text, e.g. 'ESP32-S3'", "count": 1} ]
    // types: mcu, module (shielded RF module/can), chip, soic, usb-c, usb-micro, terminal, jst, header,
    // antenna, sma, battery, coin-cell, relay, inductor, electrolytic, crystal, led, rgb-led, oled, lcd,
    // button, switch, sensor, motor, coil, buzzer, mosfet, fuse, transformer, sim, gps, camera, speaker, mic
    // 6-14 entries. Big parts first. Passives (resistors/caps) are added automatically, don't list them.
  },
  "gallery": [ {"file": "exact source filename in Images/", "title": "short", "desc": "one sentence"} ]
  // Include: PCB photos/renders, 3D CAD renders, exploded views, dimension drawings, concept drawings, BOM drawings,
  // app/web screenshots. EXCLUDE: flow charts, block diagrams, work-breakdown charts (we redraw these),
  // and any "Portfolio page - ..." sheet. Empty array if nothing qualifies.
  ,"seoTitle": "<= 60 chars",
  "seoDescription": "<= 155 chars"
}
```

## Slugs
P01 lorawan-fire-risk-monitoring · P02 smart-hotel-room-automation · P03 smart-luggage-companion · P04 smart-humidifier-controller · P05 social-status-wristband · P06 hajj-umrah-ritual-tracker · P07 gym-smoothie-vending-machine · P08 solar-mppt-charger · P09 ble-food-dye-dispenser · P10 smart-glasses-frame · P11 smart-shoe-wireless-charging · P13 rugged-field-control-enclosures · P14 ultra-slim-health-band · D01 ai-camera-pendant · D02 pharmacy-paper-folding-machine · D03 wide-temp-battery-module · D04 child-car-seat-alert · D05 gnss-tracker-upgrade · D06 esp32-c3-rgb-led-board · D07 ground-monitor-interrupter · D08 wireless-charger-usb-c-dongle · D09 line-following-robot · D10 hybrid-wireless-smart-home · D11 drone-bms-wireless-charging · D12 smart-speaker-sensor-ecosystem · D13 usb-hid-input-board · D14 rfid-pallet-tracker · D15 rfid-garment-tracking

(P12 is excluded, skip it.)

## Example diagram positions (5 cols x 3 rows, phone 2 cols x 6 rows)
sensors d[0,0] m[0,0]; power d[0,2] m[1,0]; mcu d[1,1] m[0.5,1]; radio d[2,1] m[0.5,2]; cloud d[3,1] m[0,3]; app d[4,0] m[0,4]; alerts d[4,2] m[1,4]
