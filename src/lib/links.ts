export function normalizeExternalUrl(url: string): string {
  const value = url.trim();
  if (/^(mailto:|https?:)/i.test(value) || value.startsWith("#") || value.startsWith("/")) return value;
  return value.includes("@") ? "mailto:" + value : "https://" + value;
}
