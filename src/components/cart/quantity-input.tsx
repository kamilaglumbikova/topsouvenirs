"use client";

import { useState } from "react";
import { cn } from "cn";
import { Minus, Plus } from "lucide-react";

// − [ 12 ] +   krok = minimální prodejní množství (V balení)
export function QuantityInput({
  value,
  onChange,
  step = 1,
  disabled,
  className,
}: {
  value: number;
  onChange: (value: number) => void;
  step?: number;
  disabled?: boolean;
  className?: string;
}) {
  const clamp = (v: number) =>
    Math.max(step, Math.round(v / step) * step || step);

  // Rozepsaná hodnota: onChange se volá až po potvrzení (blur / Enter),
  // ne po každém stisku klávesy (v košíku by každá číslice poslala mutaci).
  const [draft, setDraft] = useState(String(value));
  const [lastValue, setLastValue] = useState(value);
  if (value !== lastValue) {
    setLastValue(value);
    setDraft(String(value));
  }

  const commit = () => {
    const next = clamp(Number(draft));
    setDraft(String(next));
    if (next !== value) onChange(next);
  };

  const buttonClass =
    "flex h-full w-9 shrink-0 items-center justify-center text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-40 cursor-pointer";

  return (
    <div
      className={cn(
        "flex h-9 w-28 shrink-0 items-stretch overflow-hidden rounded-md border bg-background transition-shadow focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/30",
        disabled && "opacity-60",
        className,
      )}
    >
      <button
        type="button"
        aria-label="Méně"
        disabled={disabled || value <= step}
        onClick={() => onChange(clamp(value - step))}
        className={buttonClass}
      >
        <Minus className="size-4" />
      </button>
      <input
        type="number"
        inputMode="numeric"
        min={step}
        step={step}
        value={draft}
        disabled={disabled}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
        aria-label="Množství"
        className="w-0 min-w-0 flex-1 border-x bg-transparent text-center text-sm font-medium tabular-nums outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
      />
      <button
        type="button"
        aria-label="Více"
        disabled={disabled}
        onClick={() => onChange(clamp(value + step))}
        className={buttonClass}
      >
        <Plus className="size-4" />
      </button>
    </div>
  );
}
