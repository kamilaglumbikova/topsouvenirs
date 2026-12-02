import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "../ui/button";
import type { Banner } from "@/lib/magento/types";

type HeroBannerProps = {
  hero: Banner;
};

const HeroBanner = ({ hero }: HeroBannerProps) => {
  return (
    <section className="relative h-[60vh] min-h-80">
      <Image
        src={hero.image}
        alt={hero.title}
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 flex flex-col items-start justify-center gap-4 bg-black/30 px-8 text-white md:px-16">
        <h1 className="text-4xl font-bold md:text-6xl">{hero.title}</h1>
        <p className="text-lg">{hero.text}</p>
        <Link href={hero.href} className={buttonVariants({ size: "lg" })}>
          Nakupovat
        </Link>
      </div>
    </section>
  );
};

export default HeroBanner;
