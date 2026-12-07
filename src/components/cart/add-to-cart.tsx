"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle, ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { useAddToCart } from "@/hooks/use-cart";
import { QuantityInput } from "@/components/cart/quantity-input";
import { cn } from "@/lib/utils";

export function AddToCart({
  sku,
  name,
  minQty = 1,
  disabled,
  size = "default",
  className,
}: {
  sku: string;
  name: string;
  minQty?: number;
  disabled?: boolean;
  // default: malé tlačítko jen s ikonou (karta), lg: vysoké s textem (detail)
  size?: "default" | "lg";
  className?: string;
}) {
  const lg = size === "lg";
  const [quantity, setQuantity] = useState(minQty);
  const add = useAddToCart();
  const router = useRouter();

  return (
    <div className={cn("flex gap-2", lg && "max-[480px]:flex-col", className)}>
      <QuantityInput
        value={quantity}
        onChange={setQuantity}
        step={minQty}
        disabled={disabled || add.isPending}
        className={cn(
          "w-auto flex-1 rounded-[10px]",
          lg ? "h-12.5 max-w-36 max-[480px]:max-w-none" : "h-10",
        )}
      />
      <button
        type="button"
        disabled={disabled || add.isPending}
        onClick={() =>
          add.mutate(
            { sku, quantity },
            {
              onSuccess: () =>
                toast.success(`${name} je v košíku`, {
                  action: {
                    label: "Do košíku",
                    onClick: () => router.push("/cart"),
                  },
                }),
            },
          )
        }
        aria-label={
          add.isPending
            ? "Přidávám…"
            : disabled
              ? "Vyprodáno"
              : "Přidat do košíku"
        }
        title={disabled ? "Vyprodáno" : "Přidat do košíku"}
        className={cn(
          "flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-brand text-brand-foreground transition hover:brightness-110 disabled:opacity-50 disabled:hover:brightness-100",
          lg ? "h-12.5 flex-1 px-5 font-semibold max-[480px]:flex-none" : "size-10",
        )}
      >
        {add.isPending ? (
          <LoaderCircle className="size-5 animate-spin" aria-hidden />
        ) : (
          <ShoppingCart className="size-5" aria-hidden />
        )}
        {lg && <span aria-hidden>{disabled ? "Vyprodáno" : "Do košíku"}</span>}
      </button>
    </div>
  );
}
