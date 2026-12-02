// Rozložení menu: "left" = sloupec vlevo (jako původní web), "top" = mega menu v headeru.
// Přepíná se v .env.local: MENU_LAYOUT=top
export type MenuLayout = "left" | "top";

export const menuLayout: MenuLayout =
  process.env.MENU_LAYOUT === "top" ? "top" : "left";
