"use client";

import { useOptimistic, useTransition } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { CURRENCIES, currencyLabels, type Currency } from "@/lib/currency";
import { setCurrency } from "@/lib/magento/currency-actions";
import { cn } from "@/lib/utils";

// Přepínač Kč / €. Server Action uloží cookie a stránka se vykreslí znovu
// s cenami v nové měně; košík a našeptávač si data načtou znovu.
export function CurrencySwitcher({
  current,
  className,
}: {
  current: Currency;
  className?: string;
}) {
  const queryClient = useQueryClient();
  const [pending, startTransition] = useTransition();
  const [shown, setShown] = useOptimistic(current);

  const choose = (currency: Currency) => {
    if (currency === shown) return;
    startTransition(async () => {
      setShown(currency);
      await setCurrency(currency);
      await queryClient.invalidateQueries();
    });
  };

  return (
    <div
      role="group"
      aria-label="Měna"
      aria-busy={pending}
      className={cn(
        "inline-flex rounded-lg border bg-card p-0.5 text-sm",
        pending && "opacity-70",
        className,
      )}
    >
      {CURRENCIES.map((c) => (
        <button
          key={c}
          type="button"
          aria-pressed={shown === c}
          onClick={() => choose(c)}
          className={cn(
            "min-w-9 rounded-md px-2 py-0.5 font-medium transition",
            shown === c
              ? "bg-brand text-brand-foreground"
              : "text-subtle hover:text-foreground",
          )}
        >
          <span className="sr-only">{c}</span>
          <span aria-hidden>{currencyLabels[c]}</span>
        </button>
      ))}
    </div>
  );
}

// Místo přepínače, dokud se nenačte zvolená měna (stejná velikost, ať nic neposkočí)
export function CurrencySwitcherFallback({
  className,
}: {
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "inline-flex rounded-lg border bg-card p-0.5 text-sm opacity-50",
        className,
      )}
    >
      {CURRENCIES.map((c) => (
        <span key={c} className="min-w-9 px-2 py-0.5 text-center">
          {currencyLabels[c]}
        </span>
      ))}
    </div>
  );
}
