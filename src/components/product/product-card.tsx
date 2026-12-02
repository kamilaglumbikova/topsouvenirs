import Image from "next/image";
import Link from "next/link";
import { Heart, Scale, ShoppingCart, Star } from "lucide-react";
import type { Product } from "@/lib/magento/types";

const formatPrice = (value: number, currency: string) =>
  new Intl.NumberFormat("cs-CZ", { style: "currency", currency }).format(value);

// Barvy podle Hyvä tématu topsouvenirs (--color-primary / --color-primary-lighter)
const primary = "bg-[oklch(46%_0.2_265)]";
const primaryHover = "hover:bg-[oklch(52%_0.2_265)]";
const iconButton =
  "inline-flex items-center justify-center rounded-full p-2 text-slate-950 transition-colors bg-[oklch(46%_0.2_265/0.1)] hover:bg-[oklch(46%_0.2_265/0.2)] active:bg-[oklch(46%_0.2_265/0.3)]";

export function ProductCard({ product }: { product: Product }) {
  const price = product.price_range.minimum_price.final_price;
  const href = `/product/${product.url_key}`;

  return (
    <div className="relative flex h-full w-full flex-col rounded-lg border border-gray-300 bg-white p-6 text-slate-950 transition-[border-color,box-shadow] hover:border-transparent hover:shadow-lg focus-within:border-transparent focus-within:shadow-lg">
      <Link
        href={href}
        tabIndex={-1}
        title={product.name}
        className="relative mx-auto mb-3 block aspect-square w-full"
      >
        <Image
          src={product.small_image.url}
          alt={product.small_image.label}
          fill
          sizes="(min-width: 1024px) 25vw, 50vw"
          className="object-contain"
        />
      </Link>

      <div className="flex grow flex-col">
        <div className="mt-2 mb-1 text-center text-lg font-semibold">
          <Link href={href} className="hover:underline">
            {product.name}
          </Link>
        </div>

        {/* <div
          role="img"
          aria-label={`${product.name} hodnocení: 0 z 5 hvězdiček`}
          className="mx-auto flex py-1 text-yellow-400"
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={20} strokeWidth={1.5} aria-hidden="true" />
          ))}
        </div> */}

        <div className="pt-1 text-center">
          <span className="text-base font-bold">
            {formatPrice(price.value, price.currency)}
          </span>
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-4 pt-3">
          <button
            type="button"
            aria-label={`Přidat do košíku ${product.name}`}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg border-2 border-transparent px-4 py-2 text-sm font-medium text-white transition-colors select-none ${primary} ${primaryHover}`}
          >
            <ShoppingCart size={24} strokeWidth={1.5} aria-hidden="true" />
            <span className="inline md:hidden lg:inline">Přidat do košíku</span>
          </button>

          {/* <div className="flex flex-wrap gap-2">
            <button
              type="button"
              aria-label={`Přidat k oblíbeným ${product.name}`}
              className={iconButton}
            >
              <Heart size={20} strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label={`Přidat k porovnání ${product.name}`}
              className={iconButton}
            >
              <Scale size={20} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div> */}
        </div>
      </div>
    </div>
  );
}
