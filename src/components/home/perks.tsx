import Link from "next/link";
import { BookOpen, Phone, Tag, Truck } from "lucide-react";
import { siteInfo, type Perk } from "@/config/site";
import { cn } from "@/lib/utils";

const icons = { truck: Truck, tag: Tag, book: BookOpen, phone: Phone };

export function Perks({
  items = siteInfo.perks,
  className,
}: {
  items?: Perk[];
  className?: string;
}) {
  return (
    <ul
      className={cn(
        "grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 lg:grid-cols-4",
        className,
      )}
    >
      {items.map((perk) => {
        const Icon = icons[perk.icon];
        const content = (
          <>
            <Icon className="size-6.5 shrink-0 text-brand" aria-hidden />
            <span>
              <b className="block text-[15px] font-semibold text-foreground">
                {perk.title}
              </b>
              {perk.text}
            </span>
          </>
        );
        const tile =
          "flex h-full items-center gap-3 rounded-[14px] border p-3.5 text-sm text-subtle";

        return (
          <li key={perk.title}>
            {perk.href ? (
              <Link
                href={perk.href}
                className={cn(
                  tile,
                  "transition-colors hover:border-brand/35 hover:bg-soft",
                )}
              >
                {content}
              </Link>
            ) : (
              <div className={tile}>{content}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
