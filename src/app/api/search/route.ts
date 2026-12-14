import type { NextRequest } from "next/server";
import { getSearchSuggestions } from "@/lib/magento";

// Našeptávač: GET /api/search?q=magnet
// (Route Handler místo Server Action: ty běží po jedné, což by při psaní zdržovalo)
export async function GET(request: NextRequest) {
  // Jednotný tvar dotazu: "Magnet " i "magnet" sdílí jednu položku v cache
  // (Magento hledá bez ohledu na velikost písmen)
  const q = (request.nextUrl.searchParams.get("q") ?? "")
    .trim()
    .replace(/\s+/g, " ")
    .toLowerCase()
    .slice(0, 100);
  try {
    return Response.json(await getSearchSuggestions(q));
  } catch (error) {
    console.error("Našeptávač:", error);
    return Response.json({ error: "Hledání se nepodařilo" }, { status: 502 });
  }
}
