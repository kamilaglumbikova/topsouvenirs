import Image from "next/image";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import type { Banner } from "@/lib/magento/types";
import { menuLayout } from "@/config/site";
import { cn } from "@/lib/utils";

type HeroBannerProps = {
  hero: Banner;
};

// Obrázek zabírá pravých ~53 % banneru (sloupce 1fr : 1.15fr), na mobilu celou šířku.
// "left": obsah vedle menu má max. 1280 − 32 − 264 − 32 = 952 px → obrázek ~510 px.
const imageSizes =
  menuLayout === "top"
    ? "(min-width: 1280px) 670px, (min-width: 768px) 54vw, 100vw"
    : "(min-width: 1280px) 510px, (min-width: 1024px) calc((100vw - 328px) * 0.54), (min-width: 768px) 54vw, 100vw";

const HeroBanner = ({ hero }: HeroBannerProps) => {
  return (
    <section
      className={cn(menuLayout === "top" && "mx-auto max-w-7xl px-4")}
    >
      <div className="grid min-h-90 overflow-hidden rounded-[22px] border bg-linear-135 from-[#eef3ff] to-[#f8f4ec] md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] dark:from-soft dark:to-sand">
        <div className="flex flex-col justify-center gap-4 p-[clamp(24px,4vw,44px)]">
          <h1 className="text-[clamp(30px,4vw,46px)] leading-[1.08] font-extrabold text-balance">
            {hero.title}
          </h1>
          {hero.text && (
            <p className="max-w-[42ch] text-[17px] text-subtle">{hero.text}</p>
          )}
          <div className="flex flex-wrap gap-2.5">
            <Link
              href={hero.href}
              className="inline-flex h-11 items-center justify-center rounded-xl bg-price px-4.5 font-semibold whitespace-nowrap text-white transition hover:brightness-95"
            >
              {hero.cta ?? "Prohlédnout sortiment"}
            </Link>
            {hero.secondary && (
              <Link
                href={hero.secondary.href}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border bg-card px-4.5 font-semibold whitespace-nowrap text-brand transition hover:bg-brand-soft"
              >
                <BookOpen className="size-5" aria-hidden />
                {hero.secondary.label}
              </Link>
            )}
          </div>
        </div>

        <div className="relative -order-1 min-h-55 border-b md:order-none md:min-h-70 md:border-b-0 md:border-l">
          <Image
            src={hero.image}
            alt=""
            fill
            priority
            sizes={imageSizes}
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
