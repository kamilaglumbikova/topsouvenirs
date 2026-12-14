import type { Metadata } from "next";
import { Suspense } from "react";
import {
  getBanners,
  getPopularCategories,
  getRandomProducts,
  getCmsPageMeta,
  getStoreConfig,
} from "@/lib/magento";
import { pick } from "@/lib/seo";
import CarouselProducts from "@/components/layout/carousel-products";
import HeroBanner from "@/components/layout/hero-banner";
import { Perks } from "@/components/home/perks";
import { PopularCategories } from "@/components/home/popular-categories";
import { SouvenirTopics } from "@/components/home/souvenir-topics";
import { menuLayout } from "@/config/site";
import { cn } from "@/lib/utils";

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
  const [{ hero }, popularCategories] = await Promise.all([
    getBanners(),
    getPopularCategories(),
  ]);
  const container = cn(menuLayout === "top" && "mx-auto max-w-7xl px-4");

  return (
    <div className="space-y-12">
      {/* Hero banner a pod ním dlaždice s výhodami */}
      <div className="space-y-4">
        <HeroBanner hero={hero} />
        <Perks className={container} />
      </div>

      <PopularCategories categories={popularCategories} className={container} />

      <SouvenirTopics className={container} />

      {/* Ceny jsou ve zvolené měně (cookie), proto se produkty načítají až
          při požadavku; zbytek homepage zůstává předgenerovaný */}
      <Suspense fallback={<CarouselSkeleton className={container} />}>
        <NewProducts className={container} />
      </Suspense>

      {/* Top produkty: getTopProducts() + <CarouselProducts title="Top produkty" />,
          také uvnitř <Suspense> */}
    </div>
  );
}

async function NewProducts({ className }: { className?: string }) {
  // Zatím náhodný výběr: Magento neumí řadit podle data přidání
  const products = await getRandomProducts(10);
  return (
    <CarouselProducts
      title="Novinky"
      products={products}
      className={className}
    />
  );
}

function CarouselSkeleton({ className }: { className?: string }) {
  return (
    <section className={cn("animate-pulse", className)}>
      <div className="mb-4 h-8 w-40 rounded-lg bg-muted" />
      <div className="flex gap-4 overflow-hidden">
        {Array.from({ length: 5 }, (_, i) => (
          <div
            key={i}
            className="aspect-[4/5] w-[210px] shrink-0 rounded-2xl bg-muted"
          />
        ))}
      </div>
    </section>
  );
}
