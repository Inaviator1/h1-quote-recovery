const MAX_SHOP_LENGTH = 60;

export function sanitizeShopName(raw: string | string[] | undefined): string | null {
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (typeof value !== "string") return null;

  const cleaned = value
    .replace(/<[^>]*>/g, "")
    .replace(/[<>]/g, "")
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_SHOP_LENGTH)
    .trim();

  return cleaned.length > 0 ? cleaned : null;
}
