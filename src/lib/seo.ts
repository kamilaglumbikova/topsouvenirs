import type { Metadata } from "next";
import { getStoreConfig } from "@/lib/magento";

// Magento vrací prázdné hodnoty jako "" nebo null. Vezme první vyplněnou.
export const pick = (...values: (string | null | undefined)[]) =>
  values.find((v) => v && v.trim())?.trim() || undefined;

// Z HTML popisu (produkt, kategorie) udělá krátký text pro meta description.
export const toDescription = (html?: string | null, max = 160) => {
  if (!html) return undefined;
  const text = html
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return text.length > max ? `${text.slice(0, max - 1)}…` : text || undefined;
};

// Výchozí metadata celého webu z administrace Magenta.
export async function getDefaultMetadata(): Promise<Metadata> {
  const c = await getStoreConfig();
  const siteName = pick(c?.default_title, c?.store_name) ?? "Shop";
  const prefix = pick(c?.title_prefix);
  const suffix = pick(c?.title_suffix);

  return {
    metadataBase: process.env.SITE_URL
      ? new URL(process.env.SITE_URL)
      : undefined,
    title: {
      default: siteName,
      // stejně jako Magento: "prefix titulek suffix"
      template: [prefix, "%s", suffix].filter(Boolean).join(" "),
    },
    description: pick(c?.default_description),
    keywords: pick(c?.default_keywords),
    icons:
      c?.head_shortcut_icon && c.secure_base_media_url
        ? { icon: `${c.secure_base_media_url}favicon/${c.head_shortcut_icon}` }
        : undefined,
    openGraph: {
      siteName,
      locale: c?.locale ?? "cs_CZ",
      type: "website",
    },
  };
}
