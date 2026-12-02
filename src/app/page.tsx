import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  getBanners,
  getTopProducts,
  getCmsPageMeta,
  getStoreConfig,
} from "@/lib/magento";
import { pick } from "@/lib/seo";
import CarouselProducts from "@/components/layout/carousel-products";
import HeroBanner from "@/components/layout/hero-banner";

export async function generateMetadata(): Promise<Metadata> {
  const config = await getStoreConfig();
  const page = await getCmsPageMeta(config?.cms_home_page ?? "home");

  const title = pick(page?.meta_title);
  return {
    ...(title && { title }),
    ...(pick(page?.meta_description) && {
      description: pick(page?.meta_description),
    }),
    ...(pick(page?.meta_keywords) && { keywords: pick(page?.meta_keywords) }),
  };
}

export default async function Home() {
  const [{ hero, promo }, products] = await Promise.all([
    getBanners(),
    getTopProducts(),
  ]);

  return (
    <div className="space-y-16">
      {/* Hero banner */}
      <HeroBanner hero={hero} />

      {/* Top produkty */}
      <CarouselProducts title="Top produkty" products={products} />

      {/* Promo bannery */}
      <section className="mx-auto grid max-w-7xl gap-6 px-4 md:grid-cols-2">
        {promo.map((b) => (
          <Link
            key={b.title}
            href={b.href}
            className="relative block aspect-[2/1] overflow-hidden rounded-lg"
          >
            <Image
              src={b.image}
              alt={b.title}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
            <span className="absolute bottom-4 left-4 rounded bg-white/90 px-3 py-1 font-semibold text-black">
              {b.title}
            </span>
          </Link>
        ))}
      </section>
    </div>
  );
}
