import { z } from "zod";

export const INDIAN_MOBILE_REGEX = /^(?:\+91[\-\s]?|0)?([6-9]\d{9})$/;

export function normalizeIndianPhone(input: string): string {
  const cleaned = input.replace(/[^\d+]/g, "");
  const match = cleaned.match(/^(?:\+?91|0)?([6-9]\d{9})$/);
  if (match && match[1]) {
    return `+91 ${match[1]}`;
  }
  return input.trim();
}

export const APPLIANCE_OPTIONS = [
  "Washing Machine",
  "Geyser / Water Heater",
  "Air Conditioner (AC)",
  "Microwave Oven",
] as const;

export const PROBLEMS_BY_APPLIANCE: Record<
  (typeof APPLIANCE_OPTIONS)[number],
  string[]
> = {
  "Washing Machine": [
    "Drum not spinning or rotating",
    "Water leakage from door or hose",
    "Not draining water properly",
    "Excessive noise or heavy vibration",
    "Door lock or display error code",
    "Not powering on / stops mid-cycle",
    "Washing machine installation / maintenance",
    "Other washing machine issue",
  ],
  "Geyser / Water Heater": [
    "Geyser not heating water",
    "Water leaking from tank or safety valve",
    "Geyser tripping MCB or power switch",
    "Thermostat cut-off issue / overheating",
    "Low hot-water pressure or pipe blockage",
    "Heating element scaling / descaling service",
    "New geyser installation or uninstallation",
    "Other geyser issue",
  ],
  "Air Conditioner (AC)": [
    "AC blowing warm or weak air",
    "AC gas check / refilling needed",
    "Water dripping from indoor unit",
    "AC outdoor unit not running",
    "Ice forming on coils or copper pipe",
    "Foul odour or dusty airflow (servicing)",
    "Split / Window AC installation or uninstallation",
    "Other AC issue",
  ],
  "Microwave Oven": [
    "Runs normally but does not heat food",
    "Sparking or burning smell inside cavity",
    "Turntable glass plate not rotating",
    "Door switch / latch not closing properly",
    "Touch keypad or buttons unresponsive",
    "Sudden power trip or fuse issue",
    "Other microwave oven issue",
  ],
};

export const bookingFormSchema = z.object({
  customerName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(80, "Name must be 80 characters or fewer."),
  phoneNumber: z
    .string()
    .trim()
    .refine(
      (val) => INDIAN_MOBILE_REGEX.test(val.replace(/\s+/g, "")),
      "Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9."
    ),
  appliance: z.enum(APPLIANCE_OPTIONS, {
    message: "Please select the appliance requiring service.",
  }),
  problem: z
    .string()
    .trim()
    .min(3, "Please select or describe the appliance problem.")
    .max(150, "Problem summary is too long."),
  area: z
    .string()
    .trim()
    .min(2, "Please choose or enter your Hyderabad area.")
    .max(100, "Area name is too long."),
  preferredDate: z
    .string()
    .trim()
    .min(1, "Please pick a preferred service date.")
    .refine((dateStr) => {
      const parsed = new Date(`${dateStr}T00:00:00`);
      if (Number.isNaN(parsed.getTime())) return false;
      const now = new Date();
      const todayMidnight = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate()
      );
      return parsed.getTime() >= todayMidnight.getTime();
    }, "Preferred date cannot be in the past."),
  additionalDetails: z
    .string()
    .trim()
    .max(600, "Additional details must be 600 characters or fewer.")
    .optional()
    .default(""),
  exactLocationUrl: z
    .string()
    .trim()
    .max(300, "Location link must be 300 characters or fewer.")
    .refine(
      (val) =>
        !val ||
        /^https?:\/\/.+/.test(val) ||
        /^-?\d+(\.\d+)?,\s*-?\d+(\.\d+)?$/.test(val),
      "Enter a valid Google Maps URL or coordinates, or leave blank."
    )
    .optional()
    .default(""),
  // Spam protection fields
  companyWebsite: z.string().max(0).optional().default(""),
  formLoadedAt: z.number().optional(),
});

export type BookingFormValues = z.input<typeof bookingFormSchema>;
export type BookingParsedValues = z.output<typeof bookingFormSchema>;
