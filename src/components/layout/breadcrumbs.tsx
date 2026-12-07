import Link from "next/link";

export type Crumb = { name: string; href: string };

// Úvod / Kategorie / Aktuální stránka (poslední položka není odkaz)
export function Breadcrumbs({
  items,
  current,
  className,
}: {
  items: Crumb[];
  current: string;
  className?: string;
}) {
  return (
    <nav aria-label="Drobečková navigace" className={className}>
      <ol className="flex flex-wrap gap-2 text-sm text-subtle">
        {[{ name: "Úvod", href: "/" }, ...items].map((b) => (
          <li key={b.href} className="flex gap-2">
            <Link href={b.href} className="hover:text-brand">
              {b.name}
            </Link>
            <span aria-hidden>/</span>
          </li>
        ))}
        <li aria-current="page" className="text-foreground">
          {current}
        </li>
      </ol>
    </nav>
  );
}
