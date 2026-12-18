/**
 * Expertise landing pages (/expertise/<slug>): one per search intent a buyer
 * types ("ESP32 development company", "LoRaWAN sensor design" ...). Each links
 * to the case studies that prove it. `cases` are /work slugs, hand-picked.
 * Copy rules: specific, defendable, no portfolio counts.
 */
export type Expertise = {
  slug: string;
  /** short name, used in nav lists and breadcrumbs */
  name: string;
  /** H1 */
  title: string;
  lead: string;
  seoTitle: string;
  seoDescription: string;
  capabilities: { title: string; desc: string }[];
  /** silicon, tools and standards we work with */
  parts: string[];
  cases: string[];
  faqs: { q: string; a: string }[];
};

export const expertise: Expertise[] = [
  {
    slug: "esp32-development",
    name: "ESP32 development",
    title: "ESP32 product development, from schematic to fleet updates",
    lead: "Custom ESP32, ESP32-S3 and ESP32-C3 boards with production firmware, Wi-Fi and BLE provisioning, secure OTA and the app that talks to them.",
    seoTitle: "ESP32 Development Company: Boards, Firmware, OTA",
    seoDescription: "Custom ESP32, ESP32-S3 and ESP32-C3 hardware and ESP-IDF firmware: Wi-Fi/BLE provisioning, secure boot, OTA, low-power design and companion apps.",
    capabilities: [
      { title: "Custom ESP32 boards", desc: "Module or chip-down designs, antenna keep-outs, USB-C power, Li-ion charging and the test points your factory needs." },
      { title: "ESP-IDF firmware", desc: "FreeRTOS task design, NVS storage, watchdogs and structured logging, written in ESP-IDF rather than a prototype sketch." },
      { title: "Provisioning and pairing", desc: "BLE or SoftAP Wi-Fi provisioning, QR pairing and cloud claim flows that a non-technical user finishes in under a minute." },
      { title: "Secure boot and OTA", desc: "Flash encryption, secure boot v2 and A/B OTA partitions with rollback, so a bad update never bricks a unit in the field." },
      { title: "Low-power design", desc: "Light and deep sleep, ULP wake sources and measured current profiles, so battery claims come from a bench, not a guess." },
      { title: "Cameras, audio and motors", desc: "ESP32-S3 camera and I2S audio pipelines, PWM and stepper control, and sensors over I2C, SPI and RS-485." },
    ],
    parts: ["ESP32", "ESP32-S3", "ESP32-C3", "ESP32-C6", "ESP-IDF", "FreeRTOS", "ESP RainMaker", "MQTT", "Secure Boot v2", "Flash encryption"],
    cases: ["rfid-pallet-tracker", "smart-hotel-room-automation", "smart-humidifier-controller", "ai-camera-pendant", "ble-food-dye-dispenser", "esp32-c3-rgb-led-board", "ground-monitor-interrupter", "line-following-robot", "pharmacy-paper-folding-machine"],
    faqs: [
      { q: "Do you design with ESP32 modules or the bare chip?", a: "Both. A pre-certified module (WROOM, MINI) keeps radio certification simpler and is the usual choice under about 10k units a year. Chip-down saves cost and space at volume, and we do the RF matching and antenna tuning for it." },
      { q: "Arduino or ESP-IDF?", a: "Production firmware goes in ESP-IDF. It gives us secure boot, flash encryption, partition control and proper OTA. Arduino is fine for a quick proof of concept, and we port such code to ESP-IDF when it heads to production." },
      { q: "Can you make an ESP32 product run on batteries?", a: "Yes, if the duty cycle allows it. A Wi-Fi connection costs roughly 100 to 300 mA for a second or two, so we budget wake-ups, use deep sleep at around 10 µA and measure the real profile on a power analyser before we promise a battery life." },
      { q: "How do OTA updates work on your ESP32 devices?", a: "Two app partitions: the new image downloads into the idle one, is verified, and the device boots into it. If it fails health checks it rolls back automatically. Images are signed, and we can stage releases to a percentage of the fleet." },
      { q: "Can you take over an existing ESP32 project?", a: "Yes. We start with a short review of the schematic, layout and firmware, list what blocks production, and fix those first rather than rewriting everything." },
    ],
  },
  {
    slug: "nrf52-ble-development",
    name: "nRF52 and BLE wearables",
    title: "Nordic nRF52 and nRF53 development for BLE wearables",
    lead: "Small, low-power Bluetooth LE devices on Nordic silicon: wearables, trackers and sensors, with Zephyr firmware, DFU and the phone app.",
    seoTitle: "nRF52 / BLE Wearable Development: Hardware, Firmware, App",
    seoDescription: "Nordic nRF52840, nRF52832 and nRF5340 hardware and nRF Connect SDK firmware for BLE wearables: low power, DFU, custom GATT services and mobile apps.",
    capabilities: [
      { title: "Wearable hardware", desc: "Dense 4 to 8 layer boards, flex and rigid-flex, chip antennas and charging contacts sized for a wrist, a shoe or a frame." },
      { title: "nRF Connect SDK firmware", desc: "Zephyr RTOS, devicetree, power management and MCUboot, on the SDK Nordic now supports for new designs." },
      { title: "Custom GATT services", desc: "Service and characteristic design, bonding and security levels, and a protocol your app team can rely on." },
      { title: "Microamp power budgets", desc: "Advertising intervals, connection parameters and sensor duty cycles tuned against a measured profile on a Power Profiler Kit." },
      { title: "DFU that works in the field", desc: "Signed images over BLE through the phone app, with resumable transfers and rollback." },
      { title: "The app side", desc: "Flutter or native iOS and Android apps with background BLE, reconnection and sync handled properly." },
    ],
    parts: ["nRF52840", "nRF52832", "nRF52810", "nRF5340", "nRF Connect SDK", "Zephyr RTOS", "MCUboot", "Bluetooth LE 5", "Power Profiler Kit II", "Flutter"],
    cases: ["ultra-slim-health-band", "social-status-wristband", "child-car-seat-alert", "hybrid-wireless-smart-home", "smart-glasses-frame", "smart-shoe-wireless-charging"],
    faqs: [
      { q: "nRF5 SDK or nRF Connect SDK?", a: "New designs go on the nRF Connect SDK (Zephyr). Nordic has put the nRF5 SDK in maintenance mode, so starting a product on it means a migration later. We can maintain existing nRF5 SDK products too." },
      { q: "How small can you make a BLE wearable?", a: "The limit is usually the battery and the antenna, not the electronics. An nRF52 in a QFN or WLCSP package, a chip antenna and a 40 to 100 mAh cell fit in a band a few millimetres thick." },
      { q: "What battery life is realistic?", a: "It depends on what the device does. A band that advertises once a second and samples a sensor every few seconds averages tens of microamps and lasts weeks on a small cell. Continuous streaming cuts that to days. We measure before we quote a number." },
      { q: "Do you handle Bluetooth qualification?", a: "We design on modules or reference layouts that keep qualification simple, and prepare the documents for the Bluetooth SIG listing and the radio test lab. Certification itself is done by an accredited lab." },
      { q: "Can you build the companion app too?", a: "Yes. The same team writes the firmware and the app, so the GATT protocol, pairing and DFU are designed once and tested end to end." },
    ],
  },
  {
    slug: "lorawan-development",
    name: "LoRaWAN devices",
    title: "LoRaWAN sensor and gateway development",
    lead: "Battery-powered LoRa and LoRaWAN devices that report for years from fields, rooftops and plant rooms, plus the network server and dashboard behind them.",
    seoTitle: "LoRaWAN Device Development: Sensors, Gateways, Dashboards",
    seoDescription: "LoRa and LoRaWAN sensor nodes and gateways: radio and antenna design, multi-year battery budgets, network server integration (TTN, ChirpStack) and dashboards.",
    capabilities: [
      { title: "Sensor nodes", desc: "Low-power LoRa nodes with environmental, gas, level and pulse inputs, sized around a measured battery budget." },
      { title: "Radio and antenna", desc: "Module or chip-down SX126x designs, matching and antenna placement for the enclosure the device actually lives in." },
      { title: "LoRaWAN stack", desc: "Class A and C devices, OTAA join, ADR and regional plans (EU868, US915, AS923, IN865) on LoRaMac-node or vendor stacks." },
      { title: "Gateways and backhaul", desc: "Gateway selection and setup with Ethernet, Wi-Fi or cellular backhaul, and The Things Stack or ChirpStack as the network server." },
      { title: "Payload and cloud", desc: "Compact payload encoders, uplink decoders, and ingestion into a time-series store with alerts." },
      { title: "Rugged enclosures", desc: "IP-rated housings, cable glands and UV-stable plastics for outdoor installs." },
    ],
    parts: ["Semtech SX1262", "E22-900M22S", "STM32WLE5", "LoRaWAN 1.0.4", "The Things Stack", "ChirpStack", "Class A / C", "EU868", "US915", "IP65 / IP67"],
    cases: ["lorawan-fire-risk-monitoring", "rugged-field-control-enclosures", "hybrid-wireless-smart-home"],
    faqs: [
      { q: "How far does LoRaWAN reach?", a: "Typically 2 to 5 km in towns and 10 km or more in open country with a well-placed gateway. Terrain, antenna height and spreading factor decide the real figure, so we run a site survey before committing to a gateway plan." },
      { q: "How long do LoRaWAN sensors run on a battery?", a: "A node that sends a short uplink every 15 minutes and sleeps at a few microamps runs several years on a pair of AA lithium cells. Faster reporting, high spreading factors or power-hungry sensors shorten that, and we show the arithmetic up front." },
      { q: "Public network or private gateways?", a: "Where coverage exists, a public or community network saves hardware. For farms, plants and remote sites we usually install private gateways so coverage and uptime are under your control." },
      { q: "LoRaWAN or cellular (LTE-M / NB-IoT)?", a: "LoRaWAN wins on battery life and has no per-device data fee. Cellular wins when devices move across a country, need more data, or cannot rely on a gateway nearby. Some products carry both." },
    ],
  },
  {
    slug: "pcb-design",
    name: "PCB design",
    title: "PCB design and layout for products that go to manufacture",
    lead: "Schematic capture, multilayer layout, DFM and the full fabrication and assembly pack, from two-layer controllers to dense eight-layer wearables.",
    seoTitle: "PCB Design Services: Schematic, Layout, DFM, Gerbers",
    seoDescription: "PCB design and layout services: schematic, 2 to 8 layer and rigid-flex boards, high-speed and RF layout, DFM/DFT and complete Gerber, BOM and assembly files.",
    capabilities: [
      { title: "Schematic and part selection", desc: "Parts chosen for lifecycle, second sources and stock, not just the datasheet headline." },
      { title: "Multilayer layout", desc: "2 to 8 layers, HDI and rigid-flex, controlled impedance for USB, RF and high-speed buses." },
      { title: "Power and mixed-signal", desc: "Buck, boost and LDO stages, battery chargers, isolated measurement and clean grounds for analogue front ends." },
      { title: "RF layout", desc: "Antenna keep-outs, matching networks and module placement for Wi-Fi, BLE, LoRa, cellular and GNSS." },
      { title: "DFM and DFT", desc: "Panelisation, fiducials, test points and a fixture-friendly layout, reviewed against your fab and assembler's rules." },
      { title: "Manufacturing pack", desc: "Gerbers or ODB++, drill files, BOM with alternates, pick-and-place, assembly drawings and a test procedure." },
    ],
    parts: ["KiCad", "Altium Designer", "IPC-2221", "IPC-7351", "HDI", "Rigid-flex", "Controlled impedance", "ODB++", "JLCPCB / PCBWay", "SolidWorks"],
    cases: ["smart-shoe-wireless-charging", "ultra-slim-health-band", "solar-mppt-charger", "ground-monitor-interrupter", "wireless-charger-usb-c-dongle", "usb-hid-input-board", "wide-temp-battery-module", "esp32-c3-rgb-led-board"],
    faqs: [
      { q: "Which PCB tools do you use?", a: "KiCad and Altium Designer. You receive the native project files with the release, so any engineer can pick the design up later." },
      { q: "Who owns the design files?", a: "You do. Schematics, layout, Gerbers, BOM and firmware source transfer to you on final payment, and the NDA covers everything before that." },
      { q: "Can you work with our manufacturer?", a: "Yes. We design to your fab and assembler's capabilities, answer their engineering queries, and review the first-article boards with you." },
      { q: "How long does a PCB design take?", a: "A simple two to four layer controller usually takes two to four weeks from agreed schematic to release. Dense, RF or rigid-flex boards take longer. We give a fixed date after the schematic review." },
      { q: "Do you review existing boards?", a: "Yes. A design review covers the schematic, layout, power, EMC risks and DFM, and comes back as a prioritised list of changes." },
    ],
  },
  {
    slug: "rfid-tracking",
    name: "RFID tracking",
    title: "UHF RFID tracking systems, from reader to dashboard",
    lead: "Readers, antennas and tags for pallets, garments and assets, with the firmware that filters reads and the software that turns them into stock you can trust.",
    seoTitle: "RFID Tracking System Development: UHF Readers and Software",
    seoDescription: "UHF RFID tracking systems: EPC Gen2 reader hardware, antenna and tag selection, read filtering, LTE-M/GPS backhaul and inventory dashboards.",
    capabilities: [
      { title: "Reader hardware", desc: "Embedded UHF reader modules, antenna ports, RF power control and enclosures for docks, gates, shelves and vehicles." },
      { title: "Tag and antenna selection", desc: "Tags chosen for the material they sit on (metal, liquid, fabric) and antennas placed after on-site read tests." },
      { title: "Read filtering", desc: "Firmware that de-duplicates reads, filters by RSSI and dwell time, and tells a tag passing a gate from one sitting near it." },
      { title: "Connectivity", desc: "Wi-Fi, Ethernet or LTE-M uplink, with GNSS position for readers that travel with the goods." },
      { title: "Inventory software", desc: "Event APIs, time-series history and dashboards that show where stock is and where it went missing." },
      { title: "Pilot to rollout", desc: "Read-rate testing on your real goods before a fleet order, so the system is proven on site." },
    ],
    parts: ["EPC Gen2 (ISO 18000-63)", "ThingMagic M7E-MEGA", "ThingMagic M6E-Nano", "PE42442 RF switch", "ESP32-S3", "Quectel BG77", "LTE-M / NB-IoT", "GNSS", "PostgreSQL", "TimescaleDB"],
    cases: ["rfid-pallet-tracker", "rfid-garment-tracking"],
    faqs: [
      { q: "What read range should we expect from UHF RFID?", a: "Passive UHF tags read from about 1 to 10 m, depending on reader power, antenna gain, tag size and what the tag is stuck to. Metal and liquids cut range sharply unless you use tags built for them." },
      { q: "Can RFID count a full pallet at once?", a: "Yes, that is the main advantage over barcodes. Gen2 anti-collision reads hundreds of tags per second. Getting every tag on a dense pallet still depends on antenna placement and tag orientation, which we test on your goods." },
      { q: "RFID or BLE beacons for asset tracking?", a: "RFID tags are passive, cost cents and last forever, but need a reader nearby. BLE tags carry a battery and are seen by cheaper gateways from further away. High-volume goods suit RFID; fewer, higher-value assets often suit BLE." },
      { q: "Can you integrate with our ERP or WMS?", a: "Yes. The platform exposes REST and webhook events, and we build the connector to your warehouse or ERP system." },
    ],
  },
  {
    slug: "stm32-firmware",
    name: "STM32 firmware",
    title: "STM32 firmware and hardware development",
    lead: "Bare-metal and FreeRTOS firmware on STM32, from ultra-low-power U5 sensors to H7 controllers, written to be tested, updated and maintained.",
    seoTitle: "STM32 Firmware Development: Low-Power, RTOS, Bootloaders",
    seoDescription: "STM32 firmware and board design: STM32CubeIDE, HAL/LL drivers, FreeRTOS, low-power modes, bootloaders and field updates, from STM32G0 to STM32H7.",
    capabilities: [
      { title: "Drivers and HAL", desc: "STM32CubeMX setup, HAL and LL drivers, DMA-driven peripherals and clean board support layers." },
      { title: "RTOS and scheduling", desc: "FreeRTOS or Zephyr task design, queues and timing analysis for control loops that cannot miss a deadline." },
      { title: "Low-power modes", desc: "Stop and Standby modes, LPUART and RTC wake-ups, with current measured per state." },
      { title: "Bootloaders and updates", desc: "Dual-bank or external-flash updates over UART, USB, BLE or cellular, signed and with rollback." },
      { title: "Sensors and protocols", desc: "I2C, SPI, CAN, RS-485 and Modbus, GNSS parsing, displays and audio." },
      { title: "Test and debug", desc: "Unit tests on the host, hardware-in-the-loop checks, fault handlers that log the cause, and ST-LINK debug access kept in the design." },
    ],
    parts: ["STM32U575", "STM32H743", "STM32L476", "STM32G071", "STM32F103", "STM32CubeIDE", "STM32CubeMX", "FreeRTOS", "CAN / RS-485", "Modbus RTU"],
    cases: ["hajj-umrah-ritual-tracker", "wide-temp-battery-module", "gnss-tracker-upgrade", "drone-bms-wireless-charging"],
    faqs: [
      { q: "HAL, LL or bare registers?", a: "HAL for most peripherals, because it is maintained by ST and readable by the next engineer. LL or direct register access where timing or code size demands it, such as fast ISRs and DMA chains." },
      { q: "Which STM32 should our product use?", a: "It depends on power, peripherals and price. U5 and L4 for battery devices, G0 and G4 for cost-sensitive control, H7 for heavy processing and displays, WL when you want LoRa on the same chip. We pick against the real requirements and current stock." },
      { q: "Can you update STM32 firmware in the field?", a: "Yes. We add a bootloader that receives signed images over the product's existing link, writes them to a second bank or external flash, and only switches after verification." },
      { q: "Can you fix firmware another team wrote?", a: "Yes. We begin with a code and architecture review, add fault logging, then fix the issues in order of risk." },
    ],
  },
  {
    slug: "battery-bms-design",
    name: "Battery and BMS design",
    title: "Battery-powered product design and BMS development",
    lead: "Charging, protection, fuel gauging and power budgets for Li-ion, LiPo and primary-cell products, from coin-cell wearables to 2S drone packs.",
    seoTitle: "Battery & BMS Design Services: Li-ion, Charging, Fuel Gauge",
    seoDescription: "Battery-powered product design: Li-ion/LiPo charging, BMS and protection, fuel gauges, power budgets, solar MPPT and safety for wearables, drones and IoT.",
    capabilities: [
      { title: "Power budgets", desc: "Every mode measured and summed, with self-discharge and ageing included, so the battery life on the box is real." },
      { title: "Charging", desc: "Linear and switching chargers, USB-C and USB PD input, wireless charging and solar MPPT." },
      { title: "Protection and BMS", desc: "Over-voltage, under-voltage, over-current and temperature protection, cell balancing for multi-cell packs." },
      { title: "Fuel gauging", desc: "Coulomb counting and model-based gauges so the percentage on screen matches what is left in the cell." },
      { title: "Cell selection", desc: "Li-ion, LiPo, LiFePO4, lead-acid and Li-SOCl2 primaries, chosen for temperature range, size and shipping rules." },
      { title: "Safety and transport", desc: "Thermal design, NTC sensing and preparing for IEC 62133 and UN 38.3 testing at an accredited lab." },
    ],
    parts: ["BQ25601", "BQ25792", "MAX17320", "MAX17048", "BQ27441", "nPM1100", "LiFePO4", "Li-SOCl2", "IEC 62133", "UN 38.3"],
    cases: ["drone-bms-wireless-charging", "solar-mppt-charger", "wide-temp-battery-module", "ultra-slim-health-band", "smart-speaker-sensor-ecosystem", "line-following-robot"],
    faqs: [
      { q: "How do you estimate battery life?", a: "We measure current in every state on a power analyser, weight each state by how long the device spends in it, then divide usable capacity by that average. A 200 mAh cell at a 0.5 mA average gives about 400 hours before derating for temperature and ageing." },
      { q: "Can you design the BMS for a multi-cell pack?", a: "Yes, for small packs (1S to 4S): protection, balancing, charging and gauging. Larger traction packs need a specialist pack builder, and we design the electronics that talk to their BMS." },
      { q: "Do you handle battery certification?", a: "We design to IEC 62133 and UN 38.3 requirements and prepare the test samples and documents. The tests themselves are done by an accredited lab." },
      { q: "Can a product charge from USB-C and wirelessly?", a: "Yes. We combine USB-C or USB PD input with a Qi receiver and a power-path charger, so either source charges the cell and the device keeps running while it does." },
    ],
  },
  {
    slug: "wireless-charging-design",
    name: "Wireless charging",
    title: "Wireless charging design, Qi transmitters and receivers",
    lead: "Qi and custom inductive charging for wearables, shoes, drones and docks: coil design, power stages, foreign-object detection and the enclosure around them.",
    seoTitle: "Wireless Charging Design: Qi Transmitters and Receivers",
    seoDescription: "Wireless charging product design: Qi BPP/EPP transmitters and receivers, coil selection, alignment, foreign object detection, thermal design and USB-C input.",
    capabilities: [
      { title: "Receivers in tight spaces", desc: "Qi receivers and coils fitted into wearables and footwear, with ferrite shielding to protect nearby electronics." },
      { title: "Transmitters and docks", desc: "Single and multi-coil transmitters, USB-C PD input and alignment features that make placement forgiving." },
      { title: "Efficiency and heat", desc: "Coil and frequency choices, low-loss MOSFET bridges and thermal tests so the product charges without getting hot." },
      { title: "Safety", desc: "Foreign-object detection, over-temperature cut-off and charge termination that protect the cell." },
      { title: "Firmware", desc: "Charge state reporting over BLE, fault codes and power negotiation." },
      { title: "Enclosure integration", desc: "Coil gap, wall thickness and materials designed together with the mechanical team." },
    ],
    parts: ["Qi BPP", "Qi EPP", "STWBC2-HP", "STWLC38", "BQ51050B", "USB-C PD 3.0", "TCPP02-M18", "Ferrite shielding"],
    cases: ["smart-shoe-wireless-charging", "drone-bms-wireless-charging", "wireless-charger-usb-c-dongle"],
    faqs: [
      { q: "How far can wireless charging work?", a: "Standard Qi works over a few millimetres of gap, up to roughly 10 mm with careful coil design. Beyond that efficiency falls quickly. For larger gaps we look at custom coils, higher power or resonant designs, and say plainly what efficiency to expect." },
      { q: "Qi-certified or custom?", a: "Qi certification lets any Qi pad charge your product, which suits consumer devices. A custom inductive link suits sealed products that only charge on their own dock, and avoids the certification cost." },
      { q: "Does wireless charging heat the battery?", a: "Some heat is unavoidable. We keep it in limits through coil alignment, charge current, ferrite shielding and temperature cut-offs, and verify it with thermal tests in the final enclosure." },
    ],
  },
  {
    slug: "cellular-iot-gps-trackers",
    name: "Cellular IoT and GPS",
    title: "LTE-M, NB-IoT and GPS tracker development",
    lead: "Devices that report from anywhere: cellular modems, GNSS, power-saving modes and the cloud that receives their data.",
    seoTitle: "LTE-M / NB-IoT & GPS Tracker Development",
    seoDescription: "Cellular IoT and GPS tracker development: LTE-M/NB-IoT modem integration, PSM/eDRX power saving, GNSS, SIM and eSIM, antennas and device cloud.",
    capabilities: [
      { title: "Modem integration", desc: "LTE-M and NB-IoT modules, AT command drivers, SIM and eSIM, and network registration that recovers on its own." },
      { title: "Power saving", desc: "PSM and eDRX tuned against the reporting interval, so a tracker sleeps at microamps between fixes." },
      { title: "GNSS", desc: "Multi-constellation receivers, assisted GNSS and fix strategies that trade accuracy for battery where it makes sense." },
      { title: "Antennas and RF", desc: "Cellular and GNSS antennas placed and tuned inside the real enclosure, ready for carrier and radio testing." },
      { title: "Device cloud", desc: "MQTT or CoAP ingestion, device registry, remote configuration and OTA updates over cellular." },
      { title: "Maps and alerts", desc: "Live maps, geofences and alerts in a web dashboard and mobile app." },
    ],
    parts: ["Quectel BG77", "Quectel BG95", "u-blox MAX-M10S", "ATGM336H", "LTE-M / NB-IoT", "PSM / eDRX", "AssistNow", "MQTT / CoAP"],
    cases: ["rfid-pallet-tracker", "gnss-tracker-upgrade", "hajj-umrah-ritual-tracker", "smart-luggage-companion"],
    faqs: [
      { q: "LTE-M or NB-IoT?", a: "LTE-M handles movement between cells, voice and more data, so it suits trackers. NB-IoT reaches deeper indoors and underground at lower data rates, so it suits static meters. Many modules do both, and coverage in your markets decides." },
      { q: "How long can a cellular GPS tracker run on a battery?", a: "A tracker that wakes, gets a fix and reports every hour can run months on a few thousand mAh. Reporting every minute drops that to days. We model the profile and pick the interval with you." },
      { q: "Do cellular devices need certification?", a: "Yes: radio approvals such as CE or FCC, plus carrier approval on some networks. Using a pre-certified module shortens this considerably." },
    ],
  },
  {
    slug: "ble-app-development",
    name: "BLE companion apps",
    title: "Companion apps for Bluetooth and Wi-Fi devices",
    lead: "iOS and Android apps that pair, sync and update your hardware reliably, built by the same team that writes the firmware.",
    seoTitle: "BLE Companion App Development for IoT Devices",
    seoDescription: "Companion app development for BLE and Wi-Fi devices: Flutter and native iOS/Android, pairing, background sync, OTA/DFU, dashboards and cloud backends.",
    capabilities: [
      { title: "Pairing that just works", desc: "Scanning, bonding, QR and Wi-Fi provisioning flows tested across the phones your users actually own." },
      { title: "Background sync", desc: "Reconnection, data sync and notifications within iOS and Android background limits." },
      { title: "Firmware updates", desc: "OTA and DFU from the app with progress, resume and recovery." },
      { title: "Cross-platform", desc: "Flutter for one codebase on iOS and Android, or native Swift and Kotlin where the product needs it." },
      { title: "Cloud and accounts", desc: "User accounts, device ownership, sharing and a backend that stores history." },
      { title: "Store release", desc: "App Store and Google Play submission, including the Bluetooth and location permission reviews." },
    ],
    parts: ["Flutter", "Swift", "Kotlin", "CoreBluetooth", "Android BLE", "Nordic DFU", "Firebase", "MQTT", "App Store / Google Play"],
    cases: ["social-status-wristband", "smart-hotel-room-automation", "smart-humidifier-controller", "ble-food-dye-dispenser", "smart-speaker-sensor-ecosystem", "ultra-slim-health-band"],
    faqs: [
      { q: "Flutter or native for a BLE app?", a: "Flutter works well for most device apps and halves the work for two platforms. Native is worth it when the app leans heavily on background Bluetooth, watch extensions or platform-specific health APIs." },
      { q: "Why do BLE apps disconnect so often?", a: "Usually from aggressive phone power saving, wrong connection parameters, or apps that do not handle reconnection. We design the firmware and app together and test on a range of phones, including budget Android devices." },
      { q: "Can you build the app for hardware another company made?", a: "Yes, if we get the protocol documentation or the firmware source. Without either we can still reverse-engineer a GATT profile, but documentation is faster." },
    ],
  },
];

export const getExpertise = (slug: string) => expertise.find((e) => e.slug === slug);
