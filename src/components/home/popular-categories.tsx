import Image from "next/image";
import Link from "next/link";
import type { CategoryTile } from "@/lib/magento/types";

// "1 produkt", "3 produkty", "12 produktů"
const productsLabel = (n: number) =>
  n === 1 ? "produkt" : n >= 2 && n <= 4 ? "produkty" : "produktů";

// Mřížka dlaždic kategorií: obrázek 5:4 na pískovém pozadí a název
export function PopularCategories({
  title = "Oblíbené kategorie",
  categories,
  className,
}: {
  title?: string;
  categories: CategoryTile[];
  className?: string;
}) {
  if (!categories.length) return null;

  return (
    <section className={className}>
      <h2 className="mb-4 text-2xl font-bold">{title}</h2>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-3">
        {categories.map((category) => (
          <li key={category.uid}>
            <Link
              href={`/category/${category.url_key}`}
              className="flex h-full flex-col gap-2 rounded-[16px] border hover:border-brand/35 px-2 pt-3 pb-[11px] text-center transition-transform duration-150 hover:-translate-y-0.5 motion-reduce:transition-none"
            >
              <span className="relative block aspect-5/4">
                {category.image && (
                  <Image
                    src={category.image.url}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 180px, 45vw"
                    className="object-contain mix-blend-multiply dark:mix-blend-normal"
                  />
                )}
              </span>
              <span>
                <b className="block text-[15px] leading-snug font-semibold">
                  {category.name}
                </b>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
