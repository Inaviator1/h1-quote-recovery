export const TRADES = [
  "HVAC",
  "Roofing",
  "Custom Pools",
  "Solar",
  "Commercial Electrical",
  "Other",
] as const;

export type Trade = (typeof TRADES)[number];

export type PilotRequestInput = {
  name: string;
  companyName: string;
  trade: string;
  phone: string;
  email: string;
  monthlyOpenQuotes: string;
  website?: string;
};

export type PilotRequestFields = {
  name: string;
  companyName: string;
  trade: Trade;
  phone: string;
  email: string;
  monthlyOpenQuotes: number;
};

export type FieldErrors = Partial<Record<keyof PilotRequestInput, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

export function normalizePhone(value: string): string | null {
  const digits = digitsOnly(value);
  if (digits.length === 10) return `+1${digits}`;
  if (digits.length === 11 && digits.startsWith("1")) return `+${digits}`;
  return null;
}

export function parseMoney(value: string): number | null {
  const cleaned = value.replace(/[$,\s]/g, "");
  if (cleaned === "" || !/^\d+(\.\d{1,2})?$/.test(cleaned)) return null;
  const amount = Number(cleaned);
  if (!Number.isFinite(amount)) return null;
  return amount;
}

function cleanText(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

export function validatePilotRequest(raw: unknown):
  | { ok: true; data: PilotRequestFields; honeypot: boolean }
  | { ok: false; errors: FieldErrors } {
  const body = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  const input: PilotRequestInput = {
    name: cleanText(body.name, 80),
    companyName: cleanText(body.companyName, 120),
    trade: cleanText(body.trade, 40),
    phone: cleanText(body.phone, 32),
    email: cleanText(body.email, 120).toLowerCase(),
    monthlyOpenQuotes: cleanText(body.monthlyOpenQuotes, 24),
    website: cleanText(body.website, 200),
  };

  const errors: FieldErrors = {};

  if (input.name.length < 2) errors.name = "Enter your name.";
  if (input.companyName.length < 2) errors.companyName = "Enter the company name.";
  if (!TRADES.includes(input.trade as Trade)) errors.trade = "Select a trade.";

  const phone = normalizePhone(input.phone);
  if (!phone) errors.phone = "Enter a 10-digit US phone number.";

  if (!EMAIL_PATTERN.test(input.email)) errors.email = "Enter a valid email address.";

  const monthly = parseMoney(input.monthlyOpenQuotes);
  if (monthly === null || monthly < 1) {
    errors.monthlyOpenQuotes = "Enter the estimated monthly open-quote volume in dollars.";
  } else if (monthly > 50_000_000) {
    errors.monthlyOpenQuotes = "Enter a monthly volume under $50,000,000.";
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    honeypot: Boolean(input.website),
    data: {
      name: input.name,
      companyName: input.companyName,
      trade: input.trade as Trade,
      phone: phone as string,
      email: input.email,
      monthlyOpenQuotes: monthly as number,
    },
  };
}
