export type MenuLayout = "left" | "top";

export const menuLayout: MenuLayout =
  process.env.MENU_LAYOUT === "top" ? "top" : "left";

// Lišta "demo obchod" úplně nahoře. Vypne se až v ostrém provozu: DEMO_STORE=false
export const isDemoStore = process.env.DEMO_STORE !== "false";

export type Perk = {
  icon: "truck" | "tag" | "book" | "phone";
  title: string;
  text: string;
  href?: string;
};

const phone = "+420 773 184 186";
const openingHours = "po–pá 9:30–19:00";

// Dlaždice s výhodami pod hero bannerem (href je nepovinný)
const perks: Perk[] = [
  {
    icon: "truck",
    title: "Doprava zdarma",
    text: "nad 5 000 Kč",
    href: "/doprava",
  },
  { icon: "tag", title: "Ceny bez DPH", text: "pro firmy a obchody" },
  {
    icon: "book",
    title: "Katalogy v PDF",
    text: "celý sortiment",
    href: "/katalogy",
  },
  {
    icon: "phone",
    title: phone,
    text: openingHours,
    href: `tel:${phone.replace(/\s/g, "")}`,
  },
];

// Štítky "Suvenýry podle místa a motivu" na homepage. Magento zatím nemá
// atribut místo/motiv, proto štítek vede na vyhledávání podle `query`.
export type SouvenirTopic = { label: string; query: string; color: string };

const souvenirTopics: SouvenirTopic[] = [
  { label: "Praha", query: "Praha", color: "#1f3fae" },
  { label: "Gustav Klimt", query: "Klimt", color: "#e9a93b" },
  { label: "Karlštejn", query: "Karlštejn", color: "#e11d2e" },
  { label: "Konopiště", query: "Konopiště", color: "#2f8f5b" },
  { label: "Berlin", query: "Berlin", color: "#1b2347" },
  { label: "Karlovy Vary", query: "Karlovy Vary", color: "#1f3fae" },
  { label: "Český Krumlov", query: "Krumlov", color: "#e11d2e" },
  { label: "Alfons Mucha", query: "Mucha", color: "#e9a93b" },
];

// Texty a kontakty v horní liště headeru
export const siteInfo = {
  name: "TopSouvenirs",
  tagline: "se suvenýry a dárkovým zbožím",
  phone,
  email: "info@topsouvenirs.cz",
  openingHours,
  topLinks: [
    { label: "Katalogy", href: "/katalogy" },
    { label: "Doprava", href: "/doprava" },
    { label: "Jak nakupovat", href: "/jak-nakupovat" },
    { label: "Kontakt", href: "/kontakt" },
  ],
  // Hranice dopravy zdarma v Kč (ukazatel v nákupním boxu na detailu produktu)
  freeShippingFrom: 5000,
  // Země, kam jde v pokladně objednat (první je předvybraná)
  checkoutCountries: ["CZ", "SK"],
  // Záložka "Doprava a platba" na detailu produktu
  shippingInfo: ["Doprava zdarma při nákupu nad 5 000 Kč."],
  shippingLink: {
    label: "Všechny možnosti dopravy a platby",
    href: "/doprava",
  },
  // Poznámka dole v levém menu kategorií
  sidebarNote: { title: "Doprava zdarma", text: "při nákupu nad 5 000 Kč" },
  perks,
  // url_key kategorií v sekci "Oblíbené kategorie" na homepage (v tomto pořadí).
  // Prázdné = 8 kategorií s nejvíce produkty.
  popularCategories: [] as string[],
  souvenirTopics,
  // Patička: popis pod logem a sloupce odkazů (kontakty se berou z údajů výše)
  footer: {
    description:
      "Velkoobchod se suvenýry a dárkovým zbožím. Distribuce suvenýrů po Praze.",
    columns: [
      {
        title: "Nákup",
        links: [
          { label: "Jak nakupovat", href: "/jak-nakupovat" },
          { label: "Doprava", href: "/doprava" },
          { label: "Obchodní podmínky", href: "/obchodni-podminky" },
        ],
      },
      {
        title: "O nás",
        links: [
          { label: "Katalogy", href: "/katalogy" },
          { label: "Galerie", href: "/fotogalerie" },
          { label: "Kontakt", href: "/kontakt" },
        ],
      },
    ],
  },
};
