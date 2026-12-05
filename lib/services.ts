import type { RepairServiceData, ServiceSlug } from "@/types";

export const REPAIR_SERVICES: RepairServiceData[] = [
  {
    key: "washing-machine",
    slug: "washing-machine-repair-hyderabad",
    navLabel: "Washing Machine Repair",
    shortTitle: "Washing Machine Repair",
    cardDescription:
      "Front-load, top-load, fully automatic, and semi-automatic washing machine diagnostics, drum and spin repairs, leak fixes, and installation in Hyderabad.",
    h1: "Washing Machine Repair Services in Hyderabad",
    heroSubtitle:
      "Doorstep inspection and repair for front-load, top-load, fully automatic, and semi-automatic washing machines across Hyderabad apartments and homes.",
    seoTitle:
      "Washing Machine Repair in Hyderabad | Front & Top Load Service",
    seoDescription:
      "Need washing machine repair in Hyderabad? Book doorstep diagnostics for front-load, top-load & semi-automatic washers—spin faults, leaks, drum & drainage issues.",
    targetKeywords: [
      "Washing machine repair Hyderabad",
      "Washing machine service Hyderabad",
      "Washing machine repair near me",
      "Washing machine technician near me",
      "Front load washing machine repair",
      "Top load washing machine repair",
      "Automatic washing machine repair",
      "Semi automatic washing machine repair",
      "Washing machine drum repair",
      "Washing machine not spinning repair",
      "Washing machine water leakage repair",
      "Washing machine installation and servicing",
    ],
    image: "/images/washing-machine-repair.jpg",
    imageAlt:
      "Appliance repair technician inspecting the stainless steel drum and gasket of a front-load washing machine in a Hyderabad apartment utility room",
    overviewHeading:
      "Reliable Washing Machine Service for Hyderabad Homes & Apartments",
    overviewParagraphs: [
      "When a washing machine stops draining, refuses to spin, or leaks onto your utility balcony floor, everyday laundry piles up quickly. Our technicians handle doorstep washing machine repair in Hyderabad for both fully automatic and semi-automatic models.",
      "Every visit starts with structured fault checking—testing water inlet flow, drain pump clearance, motor drive belts or direct-drive assemblies, suspension rods, door interlock switches, and main control boards—so you understand the actual cause before approving a repair.",
      "Alongside reactive breakdown repairs, we also assist households relocating into apartments across Hyderabad with washing machine installation, inlet hose alignment, leveling on wet utility floors, and routine drum descaling.",
    ],
    localContextHeading:
      "Why Hyderabad Water Conditions Affect Washing Machines",
    localContextBody:
      "Many residential complexes across Kukatpally, Kondapur, Miyapur, and LB Nagar rely on mixed municipal and borewell water supplies. Higher mineral hardness gradually deposits scale inside inlet solenoid filters, heating elements, and drain pumps—leading to slow fill errors, unpleasant drum odour, and premature valve sticking if left uncleaned.",
    supportedTypesHeading: "Types of Washing Machines We Service",
    supportedTypes: [
      {
        name: "Front Load Automatic Washers",
        description:
          "Diagnostic support for inverter and belt-driven front-loading drums, door boot seals, drain pumps, heater elements, and shock absorbers.",
        highlights: [
          "Door lock latch & boot gasket leak resolution",
          "Drum bearing, spider shaft & vibration checks",
          "Heating element & NTC sensor troubleshooting",
        ],
      },
      {
        name: "Top Load Fully Automatic Washers",
        description:
          "Complete servicing for impeller and agitator top-loaders, clutch assemblies, water level pressure sensors, and PCB error codes.",
        highlights: [
          "Spin clutch, gearbox & drive motor testing",
          "Water inlet valve & pressure switch calibration",
          "Suspension rod balancing to reduce loud banging",
        ],
      },
      {
        name: "Semi-Automatic Twin-Tub Washers",
        description:
          "Practical repair for wash and spin timers, spin dryer motors, drain selector cables, and capacitor failures.",
        highlights: [
          "Spin tub brake cable & motor replacement checks",
          "Mechanical wash timer & selector repair",
          "Bellows seal & drain valve clearing",
        ],
      },
      {
        name: "Installation & Preventive Servicing",
        description:
          "Proper plumbing hook-up, anti-vibration leveling, and internal descaling maintenance for newly shifted or older machines.",
        highlights: [
          "Inlet tap adapter & secure drain hose routing",
          "Spirit-level feet balancing on tiled balconies",
          "Filter trap cleaning & mineral scale flush",
        ],
      },
    ],
    problemsHeading: "Common Washing Machine Problems We Diagnose",
    commonProblems: [
      {
        title: "Washing Machine Not Spinning or Draining",
        symptom: "Clothes remain soaking wet at the end of the wash cycle.",
        description:
          "Often triggered by a jammed coin trap, obstructed drain pump impeller, worn drive belt, faulty lid/door switch, or an unbalanced load error.",
        recommendedAction:
          "Turn off the power before checking the front pump filter trap; if water still remains or the drum stays locked, schedule an inspection.",
      },
      {
        title: "Water Leakage from Bottom or Front Door",
        symptom: "Puddles forming beneath the washer or dripping around the door rim.",
        description:
          "Commonly caused by a torn rubber door boot seal, loose inlet hose clamps, cracked detergent dispenser tubing, or blocked drain pipes backing up.",
        recommendedAction:
          "Shut off the inlet tap immediately and avoid running another cycle until the leaking hose or seal is inspected.",
      },
      {
        title: "Excessive Noise, Knocking & Vibration",
        symptom: "Machine shakes violently or walks across the utility floor during spin.",
        description:
          "Results from uneven floor leveling, fatigued shock absorbers/suspension rods, loose counterweight bolts, or worn drum bearings.",
        recommendedAction:
          "Stop the spin cycle to prevent internal tub damage and arrange mechanical suspension inspection.",
      },
      {
        title: "Machine Not Filling or Slow Water Entry",
        symptom: "Cycle pauses early with an IE, E1, or water-supply error message.",
        description:
          "Usually due to sediment blocking the mesh inlet filter—frequent in hard-water areas—or a weakened inlet solenoid valve coil.",
        recommendedAction:
          "Verify tap pressure first; if pressure is adequate, a technician can clean or replace the inlet valve assembly.",
      },
      {
        title: "Display Error Codes & Power Cuts",
        symptom: "Control panel blinks error codes or shuts off mid-wash.",
        description:
          "Can stem from voltage fluctuations, moisture reaching the display PCB, door lock sensor misfires, or motor tachogenerator faults.",
        recommendedAction:
          "Note down the exact error code shown on screen and share it when calling or messaging on WhatsApp.",
      },
      {
        title: "Foul Odour & Residue on Laundry",
        symptom: "Musty smell inside the drum or dark flakes sticking to washed clothes.",
        description:
          "Caused by detergent sludge, lint, and hard-water mineral film accumulating behind the inner drum and inside the door gasket folds.",
        recommendedAction:
          "Book a preventive drum clean and inspection alongside regular filter maintenance.",
      },
    ],
    brandDisclaimer:
      "Independent repair service covering residential washing machine models across brands. We are not an authorized service center for any manufacturer unless explicitly verified.",
    faqs: [
      {
        question: "Do you repair both front-load and top-load washing machines in Hyderabad?",
        answer:
          "Yes. Our technicians inspect front-load automatic, top-load automatic, and semi-automatic twin-tub washing machines at your residence.",
      },
      {
        question: "Why is my washing machine vibrating loudly during the spin cycle?",
        answer:
          "Loud shaking is typically caused by uneven leveling on sloped utility tiles, worn suspension rods or dampers, overloaded laundry, or early drum bearing wear. Running the machine continuously in this state can worsen tub damage, so prompt inspection is advisable.",
      },
      {
        question: "Can water leakage from a front-load washer be repaired at home?",
        answer:
          "In most cases, yes. Door gasket replacements, drain hose tightening, and pump seal fixes are normally inspected and resolved right in your utility area without moving the machine away.",
      },
      {
        question: "Do you help with washing machine installation after shifting flats?",
        answer:
          "Yes. We provide installation and re-connection services including inlet pipe fitting, drain hose placement, and leveling adjustments across Hyderabad.",
      },
      {
        question: "How long does a typical washing machine diagnosis take?",
        answer:
          "Initial inspection generally takes 30 to 45 minutes depending on the fault. Once the cause is identified, repair options and expected timelines are shared clearly before work proceeds.",
      },
    ],
    relatedBlogSlugs: [
      "common-washing-machine-problems-and-solutions",
      "how-to-maintain-your-washing-machine",
    ],
  },
  {
    key: "refrigerator",
    slug: "refrigerator-repair-hyderabad",
    navLabel: "Refrigerator Repair",
    shortTitle: "Refrigerator / Fridge Repair",
    cardDescription:
      "Single-door, double-door, and side-by-side fridge repair in Hyderabad for cooling failure, gas leaks, compressor faults, thermostat issues, and maintenance.",
    h1: "Refrigerator & Fridge Repair Services in Hyderabad",
    heroSubtitle:
      "Prompt doorstep fridge troubleshooting for single-door, double-door frost-free, and side-by-side refrigerators across Hyderabad homes.",
    seoTitle:
      "Refrigerator Repair in Hyderabad | Fridge Service Near You",
    seoDescription:
      "Fridge not cooling in Hyderabad? Book reliable refrigerator repair for single door, double door & side-by-side fridges—gas leakage, compressor & cooling faults.",
    targetKeywords: [
      "Refrigerator repair Hyderabad",
      "Fridge repair Hyderabad",
      "Refrigerator repair near me",
      "Fridge technician near me",
      "Double door refrigerator repair",
      "Single door fridge repair",
      "Side by side refrigerator repair",
      "Refrigerator cooling problem repair",
      "Fridge not cooling repair",
      "Refrigerator gas leakage repair",
      "Refrigerator compressor repair",
      "Fridge maintenance service",
    ],
    image: "/images/refrigerator-repair.jpg",
    imageAlt:
      "Refrigerator repair technician checking cooling vents inside a brushed-steel double-door fridge using a digital probe thermometer",
    overviewHeading:
      "Dependable Doorstep Fridge Repair to Protect Your Groceries",
    overviewParagraphs: [
      "A malfunctioning refrigerator cannot wait—warm food compartments quickly lead to spoiled milk, vegetables, and essentials. We offer doorstep refrigerator repair in Hyderabad focused on diagnosing cooling, airflow, electrical, and sealed-system problems cleanly at home.",
      "Whether your fridge light comes on without any cooling, your freezer builds a wall of frost while the lower compartment warms up, or the compressor keeps clicking without starting, our technician tests relays, thermistors, defrost heaters, evaporator fans, and refrigerant pressure systematically.",
      "We explain the exact fault and share repair choices transparently before replacing components or refilling refrigerant.",
    ],
    localContextHeading:
      "Managing Hyderabad Summer Heat & Voltage Fluctuations on Fridges",
    localContextBody:
      "During peak Telangana summers when kitchen temperatures climb above 35°C, refrigerator compressors run longer duty cycles. Dust-coated rear condenser coils and momentary power surges in apartment blocks often overstress start relays, inverter boards, and compressor windings—making timely cooling inspections essential.",
    supportedTypesHeading: "Types of Refrigerators Supported",
    supportedTypes: [
      {
        name: "Single Door Direct-Cool Refrigerators",
        description:
          "Troubleshooting for thermostat dials, defrost push-buttons, freezer evaporator plates, start relays, and door rubber gaskets.",
        highlights: [
          "Thermostat calibration & overload protector checks",
          "Damaged freezer coil leak inspection",
          "Door magnetic gasket sealing repair",
        ],
      },
      {
        name: "Double Door Frost-Free Refrigerators",
        description:
          "Detailed inspection of auto-defrost systems, bi-metal sensors, thermal fuses, air damper baffles, and circulation fans.",
        highlights: [
          "Freezer cold / lower fridge warm airflow fixes",
          "Defrost heater & timer / PCB board diagnostics",
          "Blocked defrost drain line clearing",
        ],
      },
      {
        name: "Side-by-Side & French Door Models",
        description:
          "Multi-zone thermistor diagnostics, dual evaporator checks, inverter compressor testing, and dispenser tubing inspections.",
        highlights: [
          "Multi-zone temperature sensor testing",
          "Inverter PCB & damper motor troubleshooting",
          "Condenser fan & dust-clogged coil cleaning",
        ],
      },
      {
        name: "Preventive Fridge Maintenance Checks",
        description:
          "Seasonal condenser cleaning, door seal alignment, and power/voltage safety inspections to keep cooling steady.",
        highlights: [
          "Rear/bottom condenser coil dust clearing",
          "Door hinge leveling & gasket air-leak test",
          "Drain tray hygiene & airflow check",
        ],
      },
    ],
    problemsHeading: "Common Refrigerator Faults We Repair",
    commonProblems: [
      {
        title: "Fridge Not Cooling Despite Power Light On",
        symptom: "Interior bulb lights up, yet both compartments feel room temperature.",
        description:
          "Frequently caused by a failed PTC start relay, tripped overload protector, defective inverter control board, or a seized compressor.",
        recommendedAction:
          "Check wall socket voltage and ensure the thermostat was not accidentally turned to zero before booking a technician visit.",
      },
      {
        title: "Freezer Works Fine, Bottom Fridge Section Is Warm",
        symptom: "Ice freezes normally on top, while milk and produce spoil below.",
        description:
          "Classic symptom in double-door frost-free models when the defrost heater or bi-metal sensor fails, causing ice to block cold air ducts to the lower cabin.",
        recommendedAction:
          "Avoid chipping ice with sharp knives—which can puncture refrigerant lines—and request a frost-free defrost system inspection.",
      },
      {
        title: "Suspected Refrigerant Gas Leakage",
        symptom: "Compressor runs continuously with poor cooling and warm side panels.",
        description:
          "Slow micro-leaks in evaporator tubing, capillary joints, or damaged freezer plates gradually reduce cooling capacity.",
        recommendedAction:
          "Proper repair requires locating and sealing the leak with nitrogen pressure testing and vacuuming before recharging refrigerant—never simple top-ups alone.",
      },
      {
        title: "Water Pooling Inside or Under the Refrigerator",
        symptom: "Water collects beneath crisper drawers or drips onto kitchen tiles.",
        description:
          "Caused by a clogged defrost drain tube behind the rear freezer panel or an overflowing evaporation tray near the compressor.",
        recommendedAction:
          "Unplug safely before mopping excess water and arrange drain line flushing if it recurs.",
      },
      {
        title: "Compressor Clicking Every Few Minutes",
        symptom: "Distinct click-hum-click cycle repeating at the back of the unit.",
        description:
          "Indicates the compressor attempts to start against high pressure or faulty relay resistance and trips its thermal overload protector.",
        recommendedAction:
          "Switch off the fridge to protect the compressor motor and arrange prompt electrical relay and compressor testing.",
      },
      {
        title: "Loose Door Gasket & Moisture Condensation",
        symptom: "Water droplets form around door frames and frost builds rapidly inside.",
        description:
          "Brittle, torn, or warped rubber door seals allow warm humid Hyderabad monsoon air to enter constantly.",
        recommendedAction:
          "Inspect the magnetic seal along all four edges; worn gaskets can be measured and replaced to restore cooling efficiency.",
      },
    ],
    brandDisclaimer:
      "Independent appliance repair provider servicing domestic refrigerators across brands. No manufacturer authorization is implied.",
    faqs: [
      {
        question: "Why is my double-door fridge cooling in the freezer but not at the bottom?",
        answer:
          "In frost-free double-door refrigerators, cold air flows from the freezer to the fresh-food section through a duct and fan. If the defrost heater, thermal fuse, sensor, or evaporator fan malfunctions, frost blocks that passage and leaves the lower shelves warm.",
      },
      {
        question: "Can refrigerator gas refilling be done at home?",
        answer:
          "Yes, after locating and sealing any leak point, testing pressure integrity, and pulling a proper vacuum, refrigerant recharging is typically completed on-site with proper tools.",
      },
      {
        question: "Should I unplug my fridge if the compressor makes a clicking noise?",
        answer:
          "Yes. Repeated clicking indicates the thermal overload switch is tripping while attempting to start the compressor. Switching it off prevents further electrical heat stress until a technician checks the relay and compressor.",
      },
      {
        question: "Do you inspect single-door, double-door, and side-by-side fridges?",
        answer:
          "Yes, our team handles residential single-door, frost-free double-door, bottom-freezer, and side-by-side refrigerators across configured Hyderabad areas.",
      },
      {
        question: "How can I keep my fridge running efficiently during Hyderabad summers?",
        answer:
          "Leave a few inches of breathing clearance behind the fridge, avoid packing air vents tightly with containers, keep the rear/bottom condenser coils dust-free, and use a reliable voltage stabilizer if your locality experiences fluctuations.",
      },
    ],
    relatedBlogSlugs: [
      "why-is-your-refrigerator-not-cooling",
      "signs-your-refrigerator-needs-professional-repair",
    ],
  },
  {
    key: "ac",
    slug: "ac-repair-hyderabad",
    navLabel: "AC Repair & Service",
    shortTitle: "Air Conditioner (AC) Repair",
    cardDescription:
      "Split AC & window AC repair in Hyderabad covering weak cooling, gas leak checking & refilling, water leakage fixes, installation, and seasonal servicing.",
    h1: "Air Conditioner (AC) Repair & Service in Hyderabad",
    heroSubtitle:
      "Complete split AC and window AC troubleshooting, cooling restoration, leak-tested gas refilling, jet servicing, and installation across Hyderabad.",
    seoTitle:
      "AC Repair in Hyderabad | Split & Window AC Service Near You",
    seoDescription:
      "Trusted AC repair in Hyderabad for split & window ACs. Book doorstep checks for weak cooling, water leakage, AC gas refilling, installation & seasonal servicing.",
    targetKeywords: [
      "AC repair Hyderabad",
      "AC service Hyderabad",
      "AC repair near me",
      "AC technician near me",
      "Split AC repair",
      "Window AC repair",
      "AC gas filling service Hyderabad",
      "AC cooling problem repair",
      "AC installation service",
      "AC maintenance service",
      "AC water leakage repair",
      "Air conditioner repair Hyderabad",
    ],
    image: "/images/ac-repair.jpg",
    imageAlt:
      "AC technician carefully inspecting and removing the dust filter of a wall-mounted split air conditioner in a bright apartment living room",
    overviewHeading:
      "Dependable Split & Window AC Repair Across Hyderabad",
    overviewParagraphs: [
      "From scorching April afternoons to humid monsoon evenings, a reliable air conditioner is essential in Hyderabad homes. We handle split AC and window AC repairs, seasonal cleaning, leak diagnostics, and installation support with straightforward communication.",
      "Before suggesting refrigerant refilling or part changes, our technicians inspect air filters, blower wheels, evaporator coils, outdoor fan motors, starting capacitors, flare-nut joints, and indoor drain lines—ensuring the underlying reason for poor cooling or dripping water is genuinely resolved.",
      "Every service step is explained clearly upfront so homeowners and tenants know exactly what inspection or repair work is being performed.",
    ],
    localContextHeading:
      "Why Pre-Summer AC Servicing Matters in Hyderabad",
    localContextBody:
      "Fine construction dust across fast-growing neighbourhoods like Gachibowli, Kondapur, Madhapur, and Kompally rapidly coats outdoor condenser fins and indoor blower blades. Dirty coils force compressors to draw higher current and fail to reject heat during 40°C+ weather—causing weak cooling, indoor coil icing, and unexpected breakdowns.",
    supportedTypesHeading: "AC Systems & Services We Cover",
    supportedTypes: [
      {
        name: "Split AC Repair & Diagnostics",
        description:
          "Troubleshooting for fixed-speed and inverter split units, indoor/outdoor PCB faults, fan motors, capacitors, and sensor errors.",
        highlights: [
          "Cooling drop & compressor tripping checks",
          "Indoor blower & outdoor condenser motor repair",
          "Flare joint inspection & refrigerant pressure tests",
        ],
      },
      {
        name: "Window AC Repair & Servicing",
        description:
          "On-site inspection of compact window units for fan blade noise, thermostat faults, clogged coils, and electrical capacitor issues.",
        highlights: [
          "Thermostat & selector switch troubleshooting",
          "Foam-wash coil cleaning & airflow restoration",
          "Drain pan alignment & vibration checks",
        ],
      },
      {
        name: "AC Maintenance & Deep Cleaning",
        description:
          "Thorough seasonal servicing of filters, evaporator fins, drain trays, and outdoor units to improve airflow and hygiene.",
        highlights: [
          "Dust-free filter, blower & cooling coil wash",
          "Drain pipe pressure flushing to stop drips",
          "Amperage & outlet vent temperature check",
        ],
      },
      {
        name: "AC Installation, Uninstallation & Gas Checks",
        description:
          "Careful mounting, copper piping connection, vacuuming, and leak-checked refrigerant filling during relocations or low-pressure issues.",
        highlights: [
          "Safe split AC dismantling & wall bracket mounting",
          "Nitrogen leak check before refrigerant recharge",
          "Insulation sleeve & drain slope verification",
        ],
      },
    ],
    problemsHeading: "Common AC Problems We Fix",
    commonProblems: [
      {
        title: "AC Running But Not Cooling Properly",
        symptom: "Indoor unit blows cool-ish or room-temperature air even at 18°C.",
        description:
          "Usually caused by dusty filters/coils, a failed outdoor fan capacitor, faulty temperature thermistor, or low refrigerant due to a copper joint leak.",
        recommendedAction:
          "Clean washable mesh filters first; if airflow remains warm or the outdoor compressor stays silent, book a technician diagnostic.",
      },
      {
        title: "Water Dripping from Indoor Split AC",
        symptom: "Water streaks down the bedroom wall or drips onto furniture.",
        description:
          "Commonly triggered by algae and dust clogging the indoor drain tray and outlet hose, or ice melting off a dirty/low-gas evaporator coil.",
        recommendedAction:
          "Switch off the AC to protect wall paint and electronics underneath until the drain line and coil are cleared.",
      },
      {
        title: "AC Gas Leakage & Pressure Drop",
        symptom: "Ice frost forms on the indoor coil or thin copper valve outside.",
        description:
          "Vibrations and ageing flare nuts slowly leak refrigerant over time. Simply topping up gas without repairing the leak wastes money.",
        recommendedAction:
          "Insist on flare/coil leak testing and vacuuming before refilling refrigerant.",
      },
      {
        title: "Unusual Noise or Heavy Vibration",
        symptom: "Rattling inside the wall unit or loud humming from the balcony compressor.",
        description:
          "Results from imbalanced blower blades, worn motor bearings, loose bracket fasteners, or debris touching the outdoor fan.",
        recommendedAction:
          "Turn the unit off and schedule an inspection before blade or fan motor damage worsens.",
      },
      {
        title: "AC Tripping MCB or Failing to Power On",
        symptom: "Circuit breaker trips seconds after turning the AC on.",
        description:
          "May stem from a shorted capacitor, damaged power cable terminal, burnt PCB relay, or grounded compressor winding.",
        recommendedAction:
          "Do not repeatedly force the breaker back on; request an electrical fault check.",
      },
      {
        title: "Unpleasant Odour During Operation",
        symptom: "Stale or damp smell whenever the blower starts.",
        description:
          "Moisture trapped inside dusty blower wheels and damp drain pans allows mould and odour buildup.",
        recommendedAction:
          "Book a thorough coil and drain tray wash prior to peak summer usage.",
      },
    ],
    brandDisclaimer:
      "We operate as an independent AC repair and maintenance service in Hyderabad and do not claim official brand authorization unless explicitly verified.",
    faqs: [
      {
        question: "How do I know if my AC actually needs gas refilling?",
        answer:
          "A sealed AC does not consume refrigerant during normal operation. Low cooling is often caused simply by clogged filters or a faulty outdoor capacitor. A technician should check operating pressure, coil temperature, and look for leaks before recommending gas refilling.",
      },
      {
        question: "Why is water leaking from my split AC indoor unit?",
        answer:
          "The most common reason is a blocked condensate drain pipe or dirty drain pan caused by dust and sludge. Less commonly, low refrigerant causes the evaporator coil to freeze and then drip heavily when the compressor pauses.",
      },
      {
        question: "How often should an AC be serviced in Hyderabad?",
        answer:
          "For typical residential use in Hyderabad, deep servicing at least once before summer—and a second mid-season or post-monsoon clean in dusty neighbourhoods—helps maintain airflow efficiency and lower strain on the compressor.",
      },
      {
        question: "Do you handle split AC shifting, uninstallation, and re-installation?",
        answer:
          "Yes, we assist with careful refrigerant pump-down, dismantling, wall mounting, flare reconnection, and testing when shifting homes within Hyderabad.",
      },
      {
        question: "Are you an authorized service center for specific AC brands?",
        answer:
          "No. We are an independent multi-appliance repair team servicing residential split and window ACs across brands without claiming manufacturer authorization.",
      },
    ],
    relatedBlogSlugs: [
      "when-should-you-service-your-ac",
      "ac-cooling-problems-during-hyderabad-summers",
    ],
  },
  {
    key: "microwave",
    slug: "microwave-oven-repair-hyderabad",
    navLabel: "Microwave Oven Repair",
    shortTitle: "Microwave Oven Repair",
    cardDescription:
      "Solo, grill, and convection microwave oven repair in Hyderabad for heating failures, cavity sparking, door switch faults, keypad issues, and turntable repairs.",
    h1: "Microwave Oven Repair Services in Hyderabad",
    heroSubtitle:
      "Safe, thorough diagnostics and repair for solo, grill, and convection microwave ovens across Hyderabad residential homes.",
    seoTitle:
      "Microwave Oven Repair in Hyderabad | Solo, Grill & Convection",
    seoDescription:
      "Microwave not heating or sparking in Hyderabad? Book safe doorstep microwave oven repair for solo, grill & convection models—door switches, magnetrons & keypads.",
    targetKeywords: [
      "Microwave oven repair Hyderabad",
      "Microwave repair near me",
      "Microwave oven service Hyderabad",
      "Microwave technician near me",
      "Microwave not heating repair",
      "Microwave sparking problem repair",
      "Microwave door repair",
      "Convection microwave repair",
      "Solo microwave repair",
      "Grill microwave repair",
    ],
    image: "/images/microwave-repair.jpg",
    imageAlt:
      "Appliance technician inspecting the door alignment and touch control panel of a stainless and black convection microwave oven on a white kitchen counter",
    overviewHeading:
      "Safe & Reliable Microwave Oven Service at Your Doorstep",
    overviewParagraphs: [
      "Because microwave ovens contain high-voltage internal capacitors and sensitive microwave energy seals, opening the outer cabinet yourself is unsafe. Our trained technicians carry out systematic microwave oven repair in Hyderabad right in your kitchen.",
      "Whether your microwave runs its fan and turntable without warming food, produces alarming sparks along the inner wall, refuses to start when the door shuts, or ignores button presses, we pinpoint the exact component fault before recommending replacement.",
      "We service countertop and built-in residential solo, grill, and convection microwaves with clear, upfront explanations.",
    ],
    localContextHeading:
      "Common Triggers for Microwave Faults in Kitchens",
    localContextBody:
      "Kitchen steam, oil splatters on the internal mica waveguide cover, occasional power spikes, and frequent door slamming gradually degrade waveguide sheets, membrane touchpads, and door micro-switches. Catching minor issues like a scorched mica sheet early prevents damage to the expensive magnetron antenna.",
    supportedTypesHeading: "Microwave Oven Models We Service",
    supportedTypes: [
      {
        name: "Solo Microwave Ovens",
        description:
          "Diagnostic repairs for everyday reheating and defrosting models—fuses, door micro-switches, rotary timers, and high-voltage circuits.",
        highlights: [
          "Magnetron, diode & HV capacitor testing",
          "Mechanical dial & timer fault repair",
          "Door latch & safety interlock replacement",
        ],
      },
      {
        name: "Grill Microwave Ovens",
        description:
          "Full electrical inspection covering upper quartz/sheath grill elements, thermal cut-out thermostats, and relay switching.",
        highlights: [
          "Grill heating element continuity checks",
          "Cavity thermal fuse & overheat protection",
          "Turntable motor & coupler repair",
        ],
      },
      {
        name: "Convection Microwave Ovens",
        description:
          "Comprehensive testing for multi-mode baking ovens including convection ring heaters, circulation fan motors, and temperature sensors.",
        highlights: [
          "Convection heater & blower fan diagnostics",
          "Touch membrane keypad & PCB repairs",
          "Waveguide cover cleaning & replacement",
        ],
      },
    ],
    problemsHeading: "Common Microwave Oven Issues We Fix",
    commonProblems: [
      {
        title: "Microwave Runs Normally But Does Not Heat Food",
        symptom: "Turntable rotates and interior lamp lights up, yet food comes out cold.",
        description:
          "Typically caused by a failed high-voltage diode, blown HV fuse, weakened magnetron, faulty transformer, or defective door interlock switch.",
        recommendedAction:
          "Unplug the microwave and schedule a safe high-voltage component inspection.",
      },
      {
        title: "Sparking or Crackling Inside the Cavity",
        symptom: "Visible electric arcs or burnt marks appearing during operation.",
        description:
          "Frequently triggered by food grease charring the mica waveguide cover on the inner wall, chipped interior cavity paint, or metallic foil left inside.",
        recommendedAction:
          "Stop heating immediately—continuing to run a sparking microwave can damage the magnetron tip permanently.",
      },
      {
        title: "Door Not Closing Cleanly or Unit Won't Start",
        symptom: "Door feels loose or display stays idle when pressing Start.",
        description:
          "Microwave ovens use multiple safety micro-switches inside the door latch mechanism; a broken plastic hook or misaligned switch disables heating safely.",
        recommendedAction:
          "Avoid forcing the door shut and request latch and micro-switch alignment.",
      },
      {
        title: "Glass Turntable Plate Not Rotating",
        symptom: "Food heats unevenly because the tray stays stationary.",
        description:
          "Usually caused by food spills jamming the roller ring, a cracked plastic drive coupler, or a burned-out synchronous turntable motor underneath.",
        recommendedAction:
          "Clean beneath the glass tray and roller ring first; if it still won't spin, book motor inspection.",
      },
      {
        title: "Touch Keypad or Buttons Unresponsive",
        symptom: "Some number keys or the Start button fail to respond.",
        description:
          "Cooking steam and moisture slowly oxidize conductive tracks inside membrane keypads or affect control board relays.",
        recommendedAction:
          "Keep the control panel dry during cleaning and schedule keypad/PCB diagnostics.",
      },
      {
        title: "Microwave Stops Mid-Cycle or Trips Breaker",
        symptom: "Powers off suddenly after a few seconds or blows a fuse.",
        description:
          "May indicate a failing primary door switch causing an intentional safety short, blocked cooling fan causing thermal cut-out, or a shorted HV capacitor.",
        recommendedAction:
          "Do not replace blown internal fuses without diagnosing why it tripped first.",
      },
    ],
    brandDisclaimer:
      "Independent microwave oven repair service covering residential brands without manufacturer authorization claims.",
    safetyNote:
      "Important safety notice: Microwave ovens store dangerous high voltage inside even after being unplugged. Never remove the outer metal casing yourself.",
    faqs: [
      {
        question: "Why is my microwave sparking inside even when there is no metal spoon?",
        answer:
          "Grease splashes on the small rectangular mica waveguide cover inside the oven wall often carbonize and create electrical arcing. Replacing a scorched waveguide cover early is usually quick and protects the magnetron from damage.",
      },
      {
        question: "Is it safe to repair a microwave oven at home?",
        answer:
          "No—homeowners should never open a microwave cabinet because internal high-voltage capacitors can retain hazardous charge even when unplugged. A trained technician discharges the circuit safely using insulated meters and tools.",
      },
      {
        question: "Can unresponsive touch buttons on a convection microwave be repaired?",
        answer:
          "Yes, in many models worn membrane keypads or faulty PCB tactile switches can be diagnosed and replaced without replacing the entire appliance.",
      },
      {
        question: "My microwave lights up and spins, why isn't it heating?",
        answer:
          "The low-voltage control board and turntable run separately from the high-voltage heating circuit. A faulty magnetron, high-voltage diode, HV fuse, or door interlock switch commonly stops heating while lights and motors still run.",
      },
      {
        question: "Do you service built-in as well as countertop microwaves in Hyderabad?",
        answer:
          "Yes, our technicians inspect countertop solo, grill, and convection units as well as residential built-in microwave ovens.",
      },
    ],
    relatedBlogSlugs: [
      "common-microwave-oven-problems",
      "how-to-choose-a-reliable-appliance-repair-technician",
    ],
  },
];

export function getServiceBySlug(
  slug: ServiceSlug
): RepairServiceData | undefined {
  return REPAIR_SERVICES.find((service) => service.slug === slug);
}

export function getOtherServices(currentSlug: ServiceSlug): RepairServiceData[] {
  return REPAIR_SERVICES.filter((service) => service.slug !== currentSlug);
}
