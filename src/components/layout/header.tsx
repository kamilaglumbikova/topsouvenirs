import Link from "next/link";
import { Suspense } from "react";
import { User } from "lucide-react";
import { isDemoStore, menuLayout, siteInfo } from "@/config/site";
import { MegaMenu } from "@/components/layout/menu/mega-menu";
import { MobileMenu } from "@/components/layout/header/mobile-menu";
import { HeaderSearch } from "@/components/layout/header/search";
import { CartIndicator } from "@/components/cart/cart-indicator";
import { SiteLogo } from "@/components/layout/site-logo";
import { getMenu } from "@/lib/magento";
import { getCurrency } from "@/lib/magento/currency";
import {
  CurrencySwitcher,
  CurrencySwitcherFallback,
} from "@/components/layout/header/currency-switcher";

export async function Header() {
  const menu = await getMenu();

  return (
    <>
      {isDemoStore && <DemoBar />}
      <TopBar />
      <header className="sticky top-0 z-30 border-b bg-background/92 backdrop-blur-md">
        {/* Mobil: logo a košík nahoře, hledání pod nimi. Od md tři sloupce se stejně
            širokými kraji, takže hledání je přesně uprostřed. */}
        <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center gap-3 px-4 py-3.5 md:grid-cols-[1fr_minmax(0,35rem)_1fr] md:gap-4">
          <div className="flex items-center gap-3 md:gap-4">
            {menuLayout === "left" ? (
              <MobileMenu items={menu} className="lg:hidden" />
            ) : (
              <MegaMenu items={menu} />
            )}

            <Link href="/" className="shrink-0" aria-label={siteInfo.name}>
              <SiteLogo priority />
            </Link>
          </div>

          <HeaderSearch className="col-span-2 row-start-2 md:col-span-1 md:col-start-2 md:row-start-1" />

          <div className="flex items-center justify-end gap-2">
            <Link
              href="/account"
              className="hidden h-11.5 items-center gap-2 rounded-xl border bg-card px-3.5 whitespace-nowrap hover:bg-soft md:flex"
            >
              <User className="size-5" aria-hidden />
              Účet
            </Link>
            <CartIndicator />
          </div>
        </div>
      </header>
    </>
  );
}

function DemoBar() {
  return (
    <p className="bg-brand px-4 py-1.5 text-center text-xs font-medium text-brand-foreground sm:text-sm">
      Demo obchod: objednávky nebudou vyřízeny.
    </p>
  );
}

// Úzká lišta nad headerem s kontakty, na mobilu skrytá
function TopBar() {
  return (
    <div className="hidden border-b text-sm text-subtle md:block">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-4.5 gap-y-1 px-4 py-1.5">
        <span>
          <b className="font-semibold text-foreground">Velkoobchod</b>{" "}
          {siteInfo.tagline}
        </span>
        <span className="flex-1" />
        <nav aria-label="Informace" className="flex gap-4.5">
          {siteInfo.topLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-brand">
              {link.label}
            </Link>
          ))}
        </nav>
        <a
          href={`tel:${siteInfo.phone.replace(/\s/g, "")}`}
          className="hover:text-brand"
        >
          {siteInfo.phone}
        </a>
        <Suspense fallback={<CurrencySwitcherFallback />}>
          <Currency />
        </Suspense>
      </div>
    </div>
  );
}

// Zvolená měna je v cookie, proto se přepínač vykresluje až při požadavku
// (v Suspense), zbytek hlavičky zůstává předgenerovaný
async function Currency() {
  return <CurrencySwitcher current={await getCurrency()} />;
}
