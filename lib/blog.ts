import { BUSINESS_CONFIG, isPlaceholderValue } from "@/lib/constants";
import type { BlogPost } from "@/types";

const EDITORIAL_AUTHOR = isPlaceholderValue(BUSINESS_CONFIG.name)
  ? "Appliance Care Technical Desk"
  : `${BUSINESS_CONFIG.name} Editorial Team`;

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "common-washing-machine-problems-and-solutions",
    title: "Common Washing Machine Problems and Their Solutions",
    seoTitle: "Common Washing Machine Problems & Practical Solutions | Hyderabad",
    seoDescription:
      "Learn why washing machines stop spinning, leak water, vibrate excessively, or fail to drain—plus safe checks before calling a Hyderabad technician.",
    category: "Washing Machine",
    publishedAt: "2026-03-12",
    updatedAt: "2026-10-18",
    readingTime: "5 min read",
    authorName: EDITORIAL_AUTHOR,
    authorRole: "Home Appliance Maintenance Desk",
    featuredImage: "/images/washing-machine-repair.jpg",
    featuredImageAlt:
      "Technician inspecting front-load washing machine drum and door seal",
    excerpt:
      "A practical troubleshooting guide for spin failures, water leaks, drainage blocks, and heavy vibration in front-load and top-load washers.",
    intro:
      "Most washing machine breakdowns start with clear warning signs—clothes coming out soaking wet, a puddle under the machine, or loud knocking during the spin cycle. Knowing which basic checks are safe at home and when a technician inspection is necessary helps avoid expensive tub or motor damage.",
    sections: [
      {
        heading: "1. Washing Machine Will Not Spin or Drain",
        paragraphs: [
          "When water stays inside the drum after a cycle finishes, the control board usually disables high-speed spinning as a safety precaution. In most households, a blocked drain pump filter or kinked outlet hose is the first suspect.",
        ],
        bullets: [
          "Unplug the machine and inspect the small front lower coin-trap door for coins, hairpins, or lint buildup.",
          "Verify the rear drain hose is not crushed behind the cabinet or elevated too high above floor level.",
          "If the pump hums without draining water, the impeller may be obstructed or worn and requires technician service.",
        ],
      },
      {
        heading: "2. Water Leaking onto the Utility Floor",
        paragraphs: [
          "Water around your machine can come from either the fresh water inlet side or the internal drain assembly. Checking the source early protects balcony tiles and adjacent electrical sockets.",
        ],
        bullets: [
          "Feel around the wall tap connection and back hose nut for loose washers.",
          "On front-loaders, inspect the grey rubber door boot folds for small tears, stuck buttons, or soap buildup preventing a flush seal.",
          "Suds overflowing through the dispenser drawer often signals excess non-HE detergent rather than a broken pipe.",
        ],
      },
      {
        heading: "3. Heavy Shaking and Banging During Spin",
        paragraphs: [
          "Unevenly distributed heavy blankets or unbalanced machine feet make the drum slam violently during spin ramp-up. Persistent vibration accelerates wear on shock absorbers and drum bearings.",
        ],
        bullets: [
          "Pause the cycle and redistribute wet towels evenly around the drum.",
          "Check that all four rubber leveling feet press firmly on the utility floor without rocking.",
          "If knocking persists even with balanced loads, suspension rods or dampers may be fatigued.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I open a locked front-load washing machine door if water is still inside?",
        answer:
          "Never force the handle open, as doing so can break the door latch hook or flood your utility room. Unplug the unit, drain water safely using the lower emergency drain tube near the coin trap, and wait a couple of minutes for the thermal door lock to release.",
      },
      {
        question: "When should I stop running a noisy washer and call a technician?",
        answer:
          "If you hear a low roaring or grinding sound while spinning the empty drum by hand, drum bearings or spider arms may be wearing down—continuing to run full loads can damage the outer tub.",
      },
    ],
    relatedServiceSlugs: ["washing-machine-repair-hyderabad"],
  },
  {
    slug: "why-is-your-geyser-not-heating-water",
    title: "Why Is Your Geyser Not Heating Water?",
    seoTitle: "Why Is Your Geyser Not Heating Water? 6 Common Causes Explained",
    seoDescription:
      "Geyser power light glows but water stays cold? Learn why electric storage, instant, and gas geysers fail to heat in Hyderabad homes and safe checks before calling.",
    category: "Geyser",
    publishedAt: "2026-04-02",
    updatedAt: "2026-10-20",
    readingTime: "6 min read",
    authorName: EDITORIAL_AUTHOR,
    authorRole: "Water Heater Service Desk",
    featuredImage: "/images/geyser-repair.jpg",
    featuredImageAlt:
      "Technician testing geyser thermostat and electrical connections with a multimeter",
    excerpt:
      "Understand why your geyser indicator lights up without warming water—from tripped thermal cut-outs and hard-water element scaling to thermostat faults.",
    intro:
      "Turning on the bathroom geyser only to get ice-cold water—even when the power indicator shines—is a common frustration. Knowing how thermostats, reset safety cut-outs, and copper heating elements behave helps you troubleshoot safely.",
    sections: [
      {
        heading: "1. Tripped Thermal Cut-Out or Failed Heating Element",
        paragraphs: [
          "Every electric storage geyser includes both an automatic thermostat and a secondary manual safety thermal cut-out. If hard-water scale coats the heating coil, the coil overheats inside and trips the cut-out—or eventually burns out.",
        ],
        bullets: [
          "Avoid repeatedly forcing a tripped power switch back on if the MCB also drops.",
          "Thick mineral crust from borewell water insulates copper elements and cuts lifespan noticeably.",
        ],
      },
      {
        heading: "2. Faulty Capillary Thermostat Calibration",
        paragraphs: [
          "When the thermostat senses water temperature incorrectly, it either switches off after barely warming the tank or fails to disconnect on time, risking boiling hot steam from the outlet.",
        ],
        bullets: [
          "Consistent lukewarm water often indicates an ageing thermostat probe or heavy tank sediment.",
          "Always switch off the geyser wall MCB before inspecting external wiring or power plugs.",
        ],
      },
      {
        heading: "3. Gas Geyser Ignition & Water Pressure Issues",
        paragraphs: [
          "Instant gas geysers rely on sufficient cold-water pressure to lift an internal rubber diaphragm and trigger battery-powered sparks before opening the gas solenoid.",
        ],
        subSections: [
          {
            heading: "Quick Check Before Booking",
            body: "On gas geysers, check whether fresh 1.5V D-cell batteries are installed and confirm the cold inlet tap is fully open before scheduling technician diagnostics.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Why does my geyser indicator turn on without heating water?",
        answer:
          "In many storage geysers, the neon power bulb wires directly to the incoming switch or thermal cut-out before the heating coil. If the copper element burns out or the thermostat opens, the indicator still glows while water stays cold.",
      },
      {
        question: "Why do geysers need periodic descaling in Hyderabad?",
        answer:
          "Hard municipal and borewell water leaves chalky mineral scale across the heating element and tank bottom, slowing heating and causing premature element failure.",
      },
    ],
    relatedServiceSlugs: ["geyser-repair-hyderabad"],
  },
  {
    slug: "when-should-you-service-your-ac",
    title: "When Should You Service Your AC?",
    seoTitle: "When Should You Service Your AC in Hyderabad? Seasonal Guide",
    seoDescription:
      "Find out the best times of year to service split and window ACs in Hyderabad, warning signs of dirty coils, and how routine care prevents summer breakdowns.",
    category: "Air Conditioner",
    publishedAt: "2026-03-01",
    updatedAt: "2026-10-15",
    readingTime: "5 min read",
    authorName: EDITORIAL_AUTHOR,
    authorRole: "HVAC Maintenance Desk",
    featuredImage: "/images/ac-repair.jpg",
    featuredImageAlt:
      "Technician removing and cleaning an indoor split air conditioner dust filter",
    excerpt:
      "Timing your AC service before peak Telangana heat improves cooling speed, cuts indoor water leakage risks, and protects the outdoor compressor.",
    intro:
      "Many homeowners wait until the first 40°C afternoon in Hyderabad to switch on the bedroom AC—only to discover dusty airflow, weak cooling, or water dripping down the wall. Planning preventive AC servicing around local weather shifts avoids mid-summer waiting.",
    sections: [
      {
        heading: "Ideal Timing for Hyderabad Homes",
        paragraphs: [
          "Because Hyderabad experiences heavy pre-summer heat from March through June followed by humid monsoon months, an annual or semi-annual maintenance schedule works best for most households.",
        ],
        bullets: [
          "Primary deep service in February or early March before daily summer usage starts.",
          "Optional second clean after monsoon or nearby construction seasons in dusty areas like Charminar, Attapur, Malakpet, or Mehdipatnam.",
        ],
      },
      {
        heading: "Signs Your AC Needs Servicing Immediately",
        paragraphs: [
          "Even if you cleaned the mesh filters last month, fine dust builds up deeper inside the blower fan drum, evaporator fins, and condensate drain pan.",
        ],
        bullets: [
          "Airflow feels noticeably weaker even at high fan speed.",
          "Damp, musty odour emerges for the first few minutes after startup.",
          "Water begins dripping slowly from the indoor unit edge.",
          "The room takes significantly longer to cool down compared to previous summers.",
        ],
      },
    ],
    faqs: [
      {
        question: "How often should I wash the removable mesh filters myself?",
        answer:
          "Rinsing the front mesh filters gently with plain water every 3 to 4 weeks during heavy summer operation keeps airflow unobstructed and reduces strain between full technician services.",
      },
      {
        question: "What does a proper AC service visit include?",
        answer:
          "A thorough visit covers cleaning indoor filters, washing evaporator coils and blower blades, flushing the condensate drain pipe, washing outdoor condenser fins, checking electrical terminals, and verifying outlet cooling temperature.",
      },
    ],
    relatedServiceSlugs: ["ac-repair-hyderabad"],
  },
  {
    slug: "common-microwave-oven-problems",
    title: "Common Microwave Oven Problems",
    seoTitle: "Common Microwave Oven Problems & Safety Guide | Hyderabad",
    seoDescription:
      "Understand why microwave ovens stop heating, spark inside, refuse to turn the glass plate, or fail to start when the door shuts—plus essential safety tips.",
    category: "Microwave Oven",
    publishedAt: "2026-04-18",
    updatedAt: "2026-10-12",
    readingTime: "5 min read",
    authorName: EDITORIAL_AUTHOR,
    authorRole: "Kitchen Appliance Desk",
    featuredImage: "/images/microwave-repair.jpg",
    featuredImageAlt:
      "Technician testing the door latch and control panel of a countertop microwave oven",
    excerpt:
      "Learn what causes no-heating faults, sparking inside the oven chamber, stuck turntables, and door switch errors—and why internal cabinet disassembly is unsafe for DIY.",
    intro:
      "Microwave ovens look deceptively simple from the outside, yet inside they combine sensitive low-voltage touch controls with high-voltage power circuitry. Identifying exterior symptoms helps you act quickly without risking electrical injury or worsening magnetron damage.",
    sections: [
      {
        heading: "1. Microwave Runs and Lights Up But Does Not Heat",
        paragraphs: [
          "When the lamp, fan, and rotating plate work normally while water stays lukewarm, the fault sits specifically within the high-voltage heating circuit or door safety interlock.",
        ],
        bullets: [
          "Blown high-voltage fuse or failed HV diode.",
          "Worn magnetron tube losing emission efficiency.",
          "Defective door micro-switch allowing fan power without engaging the transformer.",
        ],
      },
      {
        heading: "2. Sparking Inside the Cooking Chamber",
        paragraphs: [
          "If electric arcs appear inside an oven holding only ceramic or glass bowls, inspect the rectangular mica waveguide shield along the right inner wall.",
        ],
        bullets: [
          "Food grease splatters baked onto the mica sheet carbonize and cause arcing.",
          "Peeling interior enamel paint exposing bare metal can also trigger sparks.",
          "Stop using the oven immediately until the waveguide cover is cleaned or replaced.",
        ],
      },
      {
        heading: "3. Turntable Not Spinning or Keypad Frozen",
        paragraphs: [
          "Uneven heating often traces back to a cracked plastic drive coupler beneath the glass tray or a worn synchronous motor. Meanwhile, kitchen steam can corrode ribbon traces inside touch membrane keypads.",
        ],
      },
    ],
    faqs: [
      {
        question: "Why should homeowners never open a microwave oven back cover?",
        answer:
          "The high-voltage capacitor inside a microwave can store lethal electrical charge long after the wall plug is removed. Only trained technicians equipped with insulated discharge tools should inspect internal components.",
      },
      {
        question: "Is a microwave worth repairing if the plate isn't spinning?",
        answer:
          "Yes, turntable couplers and turntable motors are straightforward mechanical components that are usually quick to inspect and resolve compared to replacing the entire microwave.",
      },
    ],
    relatedServiceSlugs: ["microwave-oven-repair-hyderabad"],
  },
  {
    slug: "how-to-maintain-your-washing-machine",
    title: "How to Maintain Your Washing Machine",
    seoTitle: "How to Maintain Your Washing Machine in Hyderabad Homes",
    seoDescription:
      "Simple weekly and monthly washing machine care habits to prevent hard-water scaling, musty odours, drainage clogs, and vibration issues.",
    category: "Maintenance Guide",
    publishedAt: "2026-05-09",
    updatedAt: "2026-10-05",
    readingTime: "5 min read",
    authorName: EDITORIAL_AUTHOR,
    authorRole: "Home Appliance Maintenance Desk",
    featuredImage: "/images/hero-appliance-repair.jpg",
    featuredImageAlt:
      "Technician examining front-load washing machine controls in a bright home laundry area",
    excerpt:
      "Practical maintenance steps tailored for Hyderabad borewell and municipal water conditions to extend drum, hose, and pump lifespan.",
    intro:
      "A few consistent habits make a dramatic difference in how smoothly your washing machine runs—especially in apartments dealing with hard water residue, lint buildup, and compact balcony installations.",
    sections: [
      {
        heading: "Weekly Care Habits That Prevent Odours and Leaks",
        paragraphs: [
          "Front-load and top-load washers retain moisture inside seals and dispenser housings right after cycles finish.",
        ],
        bullets: [
          "Leave the washing machine door or lid cracked open for 30–60 minutes after laundry to dry internal moisture.",
          "Wipe the folds of the front-load rubber gasket gently to remove hair, lint, and detergent residue.",
          "Avoid stuffing the drum completely tight—leaving a hand-width gap at the top helps cleaning and spares suspension dampers.",
        ],
      },
      {
        heading: "Monthly Hard-Water & Filter Upkeep",
        paragraphs: [
          "Mineral sediment slowly restricts inlet valves and clogs pump traps. Five minutes of monthly care prevents unexpected error codes.",
        ],
        bullets: [
          "Clean the small mesh screen inside the cold-water inlet hose fitting if fill times slow down.",
          "Empty and rinse the lower drain pump coin trap every month.",
          "Use the machine's built-in Tub Clean cycle periodically with appropriate descaler or drum cleaner, following your manual.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does using extra detergent clean clothes better in hard water?",
        answer:
          "No. Excess detergent produces stubborn suds that trap lint behind the drum, trigger foam error codes, and leave stiff residue on fabrics. Stick to measured low-sudsing HE detergent suitable for your machine type.",
      },
      {
        question: "Should I cover my washing machine on an open utility balcony?",
        answer:
          "Yes, a breathable waterproof cover helps shield electronic display panels from blowing monsoon rain and harsh direct afternoon sunlight.",
      },
    ],
    relatedServiceSlugs: ["washing-machine-repair-hyderabad"],
  },
  {
    slug: "signs-your-geyser-needs-professional-repair",
    title: "Signs Your Geyser Needs Professional Repair",
    seoTitle: "7 Signs Your Geyser Needs Professional Repair | Hyderabad",
    seoDescription:
      "Spot early warning signs of geyser trouble—MCB tripping, dripping bottom covers, rusty hot water, or loud popping—before leaks or electrical faults worsen.",
    category: "Geyser",
    publishedAt: "2026-06-14",
    updatedAt: "2026-10-08",
    readingTime: "5 min read",
    authorName: EDITORIAL_AUTHOR,
    authorRole: "Water Heater Service Desk",
    featuredImage: "/images/geyser-repair.jpg",
    featuredImageAlt:
      "Technician testing thermostat and wiring underneath wall-mounted bathroom water geyser",
    excerpt:
      "Recognize subtle electrical and plumbing warning signs on electric and gas water heaters so you can arrange safe servicing early.",
    intro:
      "Because bathroom geysers handle both electricity and pressurized hot water overhead, ignoring small leaks or unusual breaker trips creates serious safety risks. Catching symptoms early keeps repairs simple and safe.",
    sections: [
      {
        heading: "Warning Signs You Should Not Ignore",
        paragraphs: [
          "Switch off the geyser MCB and schedule a technician inspection if you observe any of these symptoms:",
        ],
        bullets: [
          "Bathroom MCB or ELCB snaps off seconds after turning on the geyser switch.",
          "Water drips continuously from the lower service cover or around the top pipes.",
          "Hissing, bubbling, or knocking noises inside the tank during heating.",
          "Rust-colored water or reduced pressure coming exclusively from the hot tap.",
          "Burning plastic smell near the wall power socket or geyser bottom plate.",
          "Water becomes scalding hot with steam escaping from taps.",
        ],
      },
      {
        heading: "Immediate Safety Steps at Home",
        paragraphs: [
          "Whenever leaking water or electrical tripping occurs, switch off the dedicated geyser MCB at the distribution box first, close the cold-water inlet valve below the heater, and avoid touching wet wall surfaces around the plug point.",
        ],
      },
    ],
    faqs: [
      {
        question: "Why does my geyser make a crackling or boiling noise when heating?",
        answer:
          "Crackling or knocking sounds usually happen when thick hard-water scale coats the heating element, trapping pockets of superheated steam beneath the crust. Descaling cleans this buildup before the element burns out.",
      },
      {
        question: "Is a small drip from the pressure-release safety valve normal?",
        answer:
          "An occasional droplet during peak heating can indicate thermal expansion, whereas continuous dripping means the non-return safety valve (NRV) seat is worn or inlet pressure is excessive and should be checked.",
      },
    ],
    relatedServiceSlugs: ["geyser-repair-hyderabad"],
  },
  {
    slug: "ac-cooling-problems-during-hyderabad-summers",
    title: "AC Cooling Problems During Hyderabad Summers",
    seoTitle: "AC Cooling Problems During Hyderabad Summers: Causes & Fixes",
    seoDescription:
      "Why do split and window ACs lose cooling in 40°C+ Hyderabad heat? Learn about condenser dust, voltage drops, refrigerant leaks, and coil maintenance.",
    category: "Air Conditioner",
    publishedAt: "2026-05-24",
    updatedAt: "2026-10-14",
    readingTime: "6 min read",
    authorName: EDITORIAL_AUTHOR,
    authorRole: "HVAC Maintenance Desk",
    featuredImage: "/images/ac-repair.jpg",
    featuredImageAlt:
      "AC technician inspecting wall-mounted split air conditioner filter in living room",
    excerpt:
      "Why your AC cools adequately at midnight yet struggles at 2 PM—plus practical tips for outdoor unit placement, coil cleanliness, and pressure checks.",
    intro:
      "Every April and May across Hyderabad, households notice a puzzling pattern: their air conditioner cools fine at 11 PM, yet fails to chill the room during peak afternoon sun. Extreme outdoor heat exposes underlying airflow, electrical, and refrigerant issues quickly.",
    sections: [
      {
        heading: "1. Heat-Soaked Balcony Condenser Units",
        paragraphs: [
          "An AC works by moving heat from inside your bedroom to the outdoor unit. When outdoor balcony temperatures reach 42°C–45°C—or when the compressor sits inside an enclosed duct with poor cross-breeze or sun-facing masonry—dirty condenser fins cannot release heat effectively.",
        ],
        bullets: [
          "Wash fine dust off outdoor aluminum fins gently before summer peaks.",
          "Avoid hanging wet laundry directly in front of the outdoor exhaust fan.",
        ],
      },
      {
        heading: "2. Weak Compressor Capacitors and Afternoon Voltage Drops",
        paragraphs: [
          "Peak neighborhood AC demand often causes brief voltage dips. Weakened starting capacitors fail to kick the outdoor compressor or condenser fan into full speed, leaving the indoor unit circulating plain room-temperature air.",
        ],
      },
      {
        heading: "3. Partial Refrigerant Loss & Coil Icing",
        paragraphs: [
          "Low refrigerant reduces suction pressure, causing ice frost on indoor coils that chokes airflow. Proper repair involves nitrogen leak testing, repairing faulty flare joints, vacuuming moisture out, and recharging accurate refrigerant weight.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does setting the AC remote to 16°C cool the room faster?",
        answer:
          "No. Split ACs blow cooled air at the same coil temperature regardless of whether you choose 16°C or 24°C—the target number only controls when the compressor pauses. Setting 24°C–25°C keeps rooms comfortable without overworking the compressor in peak summer.",
      },
      {
        question: "Why does my AC stop cooling for 10 minutes in extreme afternoon heat?",
        answer:
          "If the outdoor condenser overheats due to clogged fins, poor balcony ventilation, or a failing outdoor fan motor, the compressor thermal protector temporarily shuts the unit down to protect windings.",
      },
    ],
    relatedServiceSlugs: ["ac-repair-hyderabad"],
  },
  {
    slug: "how-to-choose-a-reliable-appliance-repair-technician",
    title: "How to Choose a Reliable Appliance Repair Technician",
    seoTitle: "How to Choose a Reliable Appliance Repair Technician in Hyderabad",
    seoDescription:
      "Practical checklist for Hyderabad homeowners: transparent fault diagnosis, avoiding unnecessary gas top-ups, safety awareness, and honest service expectations.",
    category: "Maintenance Guide",
    publishedAt: "2026-07-10",
    updatedAt: "2026-10-22",
    readingTime: "5 min read",
    authorName: EDITORIAL_AUTHOR,
    authorRole: "Customer Guidance Desk",
    featuredImage: "/images/hero-appliance-repair.jpg",
    featuredImageAlt:
      "Appliance repair technician in uniform inspecting household laundry equipment",
    excerpt:
      "Use these practical criteria to evaluate an appliance repair service in Hyderabad—from clear pre-repair estimates to avoiding unnecessary component swaps.",
    intro:
      "Inviting someone into your home to work on high-value electrical appliances requires trust. Asking a few clear questions before and during inspection helps protect both your appliance and your household budget.",
    sections: [
      {
        heading: "1. Look for Structured Diagnosis Before Price Quotes",
        paragraphs: [
          "A conscientious technician tests electrical continuity, sensor resistance, water pressure, or refrigerant gauges first rather than guessing expensive PCB or compressor replacements immediately over the phone.",
        ],
      },
      {
        heading: "2. Demand Clear Explanations Without Pressure",
        paragraphs: [
          "Whether dealing with a washing machine drain pump or a split AC capacitor, you deserve a plain-language explanation of which part failed, why it happened, and what repair options exist before work begins.",
        ],
        bullets: [
          "Be cautious of anyone insisting on immediate AC 'gas refilling' without inspecting flare joints and coils for leaks first.",
          "Ask to verify whether basic issues like clogged filters, tripped thermal cut-outs, or loose plugs were ruled out.",
          "Check upfront if an independent service provider clarifies that they are independent rather than misrepresenting brand authorization.",
        ],
      },
      {
        heading: "3. Prioritize Safety and Post-Repair Verification",
        paragraphs: [
          "After repairs are finished, a reliable technician tests a full functional check—verifying spin balance and drain flow on washing machines, thermostat cut-off and leak tightness on geysers, compressor amperage on ACs, and door interlock safety on microwaves.",
        ],
      },
    ],
    faqs: [
      {
        question: "Should I verify whether a repair service is brand-authorized or independent?",
        answer:
          "Yes. If your appliance is still within the manufacturer's active warranty period, always contact the brand's official warranty center first so warranty coverage remains intact. Out-of-warranty appliances can be inspected conveniently by transparent independent technicians.",
      },
      {
        question: "What information should I keep ready before calling a technician?",
        answer:
          "Keep the appliance category (e.g., front-load washer, 25L storage geyser, split AC, or convection microwave), approximate age, exact symptom or error code, and your Hyderabad area name handy.",
      },
    ],
    relatedServiceSlugs: [
      "washing-machine-repair-hyderabad",
      "geyser-repair-hyderabad",
      "ac-repair-hyderabad",
      "microwave-oven-repair-hyderabad",
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getBlogPostsBySlugs(slugs: string[]): BlogPost[] {
  return BLOG_POSTS.filter((post) => slugs.includes(post.slug));
}
