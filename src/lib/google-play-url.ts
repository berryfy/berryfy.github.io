import type { PublicLocale } from "@/types/site";

export function googlePlayUrlForLocale(
  storeUrl: string,
  locale: PublicLocale,
): string {
  const url = new URL(storeUrl);
  url.searchParams.set("hl", locale);
  return url.toString();
}
