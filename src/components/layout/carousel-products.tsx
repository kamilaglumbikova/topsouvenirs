"use client";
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
};

const CarouselProducts = ({ title, products }: CarouselProductsProps) => {
  return (
    <section className="mx-auto max-w-7xl px-4">
      <h2 className="mb-6 text-2xl font-semibold">{title}</h2>
      {/* py-6 uvnitř viewportu dá stínu karet místo, -my-6 to vyrovná zvenku */}
      <Carousel
        opts={{ align: "start", loop: true }}
        className="relative -my-6"
      >
        <CarouselContent className="-ml-6 py-6">
          {products.map((p) => (
            <CarouselItem
              key={p.uid}
              className="basis-1/2 pl-6 md:basis-1/3 lg:basis-1/4"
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
