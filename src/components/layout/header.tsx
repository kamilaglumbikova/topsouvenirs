import Link from "next/link";
import { menuLayout } from "@/config/site";
import { MegaMenu } from "@/components/layout/menu/mega-menu";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { getMenu, getStoreLogo } from "@/lib/magento";
import { Search, ShoppingCart, User } from "lucide-react";

export async function Header() {
  const [menu, logo] = await Promise.all([getMenu(), getStoreLogo()]);

  return (
    <header className="relative border-b">
      <div className="mx-auto flex h-18 max-w-7xl items-center gap-6 px-4">
        <Link href="/" className="shrink-0">
          {logo ? (
            <Image
              src={logo.src}
              alt={logo.alt}
              width={logo.width}
              height={logo.height}
              priority
              className="h-12 w-auto"
            />
          ) : (
            <span className="text-xl font-bold">Shop</span>
          )}
        </Link>

        {/* "top": mega menu vždy; "left": jen na mobilu, na desktopu je menu v levém sloupci */}
        <MegaMenu
          items={menu}
          className={cn(menuLayout === "left" && "lg:hidden")}
        />

        <div className="ml-auto flex items-center gap-1">
          <Link
            href="/search"
            aria-label="Hledat"
            className="rounded-full p-2 hover:bg-muted"
          >
            <Search className="size-5" />
          </Link>
          <Link
            href="/account"
            aria-label="Můj účet"
            className="rounded-full p-2 hover:bg-muted"
          >
            <User className="size-5" />
          </Link>
          <Link
            href="/cart"
            aria-label="Košík"
            className="relative rounded-full p-2 hover:bg-muted"
          >
            <ShoppingCart className="size-5" />
            {/* počet kusů doplníme, až uděláme košík: */}
            {/* <span className="absolute -right-0.5 -top-0.5 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">2</span> */}
          </Link>
        </div>
      </div>
    </header>
  );
}
