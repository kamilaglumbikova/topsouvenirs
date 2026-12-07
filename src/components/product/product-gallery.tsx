"use client";

import { useState } from "react";
import Image from "next/image";
import type { Image as ProductImage } from "@/lib/magento/types";
import { cn } from "@/lib/utils";

// Velká fotka 5:4 na pískovém pozadí, pod ní náhledy (jen když je fotek víc)
export function ProductGallery({ images }: { images: ProductImage[] }) {
  const [active, setActive] = useState(0);
  const current = images[active];

  return (
    <div>
      <div className="relative aspect-5/4 overflow-hidden rounded-[20px] bg-sand">
        {current && (
          <Image
            src={current.url}
            alt={current.label}
            fill
            priority
            sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
            className="object-contain p-6 mix-blend-multiply dark:mix-blend-normal"
          />
        )}
      </div>

      {images.length > 1 && (
        <ul className="mt-2.5 grid grid-cols-4 gap-2.5">
          {images.map((image, i) => (
            <li key={image.url}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Fotka ${i + 1} z ${images.length}`}
                aria-pressed={i === active}
                className={cn(
                  "relative block aspect-5/4 w-full cursor-pointer overflow-hidden rounded-xl border-2 border-transparent bg-sand transition-colors",
                  i === active ? "border-brand" : "hover:border-border",
                )}
              >
                <Image
                  src={image.url}
                  alt=""
                  fill
                  sizes="150px"
                  className="object-contain p-1.5 mix-blend-multiply dark:mix-blend-normal"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
