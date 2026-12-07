"use client";
import Link from "next/link";
import type { Product } from "@/lib/magento/types";
import { ProductCard } from "../product/product-card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "../ui/carousel";

type CarouselProductsProps = {
  title: string;
  products: Product[];
  // Odkaz vpravo vedle nadpisu, např. "Celá kategorie"
  link?: { label: string; href: string };
  className?: string;
};

const CarouselProducts = ({
  title,
  products,
  link,
  className,
}: CarouselProductsProps) => {
  if (!products.length) return null;

  return (
    <section className={className}>
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <h2 className="text-2xl font-bold">{title}</h2>
        {link && (
          <Link
            href={link.href}
            className="shrink-0 font-semibold text-brand hover:underline"
          >
            {link.label}
          </Link>
        )}
      </div>
      <Carousel
        opts={{ align: "start", loop: true }}
        className="relative -my-6"
      >
        <CarouselContent className="-ml-4 py-6">
          {products.map((p) => (
            <CarouselItem
              key={p.uid}
              className="flex basis-1/2 pl-4 md:basis-1/3 lg:basis-1/4"
            >
              <ProductCard product={p} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-2" />
        <CarouselNext className="right-2" />
      </Carousel>
    </section>
  );
};

export default CarouselProducts;
