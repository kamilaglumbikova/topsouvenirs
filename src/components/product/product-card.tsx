import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/magento/types";
import { AddToCart } from "@/components/cart/add-to-cart";
import { cn } from "@/lib/utils";
import { formatPrice } from "@/lib/format";


export function ProductCard({ product }: { product: Product }) {
  const price = product.price_range.minimum_price.final_price;
  const href = `/product/${product.url_key}`;

  return (
    // Odkaz je jen na fotce a názvu: tlačítko uvnitř <a> by nebylo validní HTML
    <article className="@container group flex w-full min-w-0 flex-col overflow-hidden rounded-2xl border bg-card transition hover:border-[color-mix(in_srgb,var(--brand)_35%,var(--border))] hover:shadow-[0_8px_24px_-12px_rgba(20,30,80,.25)]">
      <Link href={href} className="relative block aspect-5/4 bg-sand">
        {product.small_image.url && (
          <Image
            src={product.small_image.url}
            alt={product.small_image.label}
            fill
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="object-contain p-3 mix-blend-multiply transition group-hover:scale-105 motion-reduce:transition-none dark:mix-blend-normal"
          />
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-1.5 px-3.5 pt-3 pb-3.5 max-[480px]:p-2.5">
        <p className="truncate text-xs text-subtle">{product.sku}</p>
        <h3 className="text-base leading-snug font-bold">
          <Link href={href} className="line-clamp-2 hover:text-brand">
            {product.name}
          </Link>
        </h3>
        {product.inStock !== undefined && (
          <StockStatus inStock={product.inStock} />
        )}

        <div className="mt-auto flex flex-wrap items-baseline gap-x-2 pt-1.5">
          <span className="font-heading text-xl font-extrabold whitespace-nowrap text-price">
            {formatPrice(price.value, price.currency)}
          </span>
          {product.minQty > 1 && (
            <span className="text-[13px] whitespace-nowrap text-subtle">
              balení {product.minQty} ks
            </span>
          )}
        </div>

        <AddToCart
          sku={product.sku}
          name={product.name}
          minQty={product.minQty}
          disabled={product.inStock === false}
        />
      </div>
    </article>
  );
}

export function StockStatus({ inStock }: { inStock: boolean }) {
  return (
    <span
      className={cn(
        "flex items-center gap-1.5 text-[13px]",
        inStock ? "text-success" : "text-subtle",
      )}
    >
      <span aria-hidden className="size-1.75 rounded-full bg-current" />
      {inStock ? "Skladem" : "Vyprodáno"}
    </span>
  );
}
