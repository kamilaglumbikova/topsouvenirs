import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { MapPin, Package, UserRound } from "lucide-react";
import { getCustomer } from "@/lib/magento/customer";
import type { CustomerAddress, CustomerOrder } from "@/lib/magento/types";
import { formatPrice } from "@/lib/format";
import { menuLayout } from "@/config/site";
import { cn } from "@/lib/utils";
import { LogoutButton } from "@/components/account/logout-button";

export const metadata: Metadata = {
  title: "Můj účet",
  robots: { index: false },
};

const container = cn(menuLayout === "top" && "mx-auto max-w-7xl px-4 py-6");

export default function AccountPage() {
  return (
    <Suspense fallback={<AccountSkeleton />}>
      <Account />
    </Suspense>
  );
}

async function Account() {
  const customer = await getCustomer();
  // Nepřihlášený nebo vypršelé přihlášení
  if (!customer) redirect("/account/login");

  const name = [customer.firstname, customer.lastname].join(" ").trim();

  return (
    <div className={container}>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-[clamp(30px,4vw,46px)] leading-[1.08] font-extrabold">
            Můj účet
          </h1>
          <p className="mt-1 text-subtle">Dobrý den, {customer.firstname}.</p>
        </div>
        <LogoutButton />
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <div className="space-y-6">
          <Card icon={<UserRound />} title="Kontaktní údaje">
            <p className="font-semibold">{name}</p>
            <p className="text-subtle">{customer.email}</p>
          </Card>

          <Card icon={<MapPin />} title="Adresy">
            {customer.addresses.length ? (
              <ul className="space-y-4">
                {sortAddresses(customer.addresses).map((a) => (
                  <li key={a.id}>
                    <AddressBlock address={a} />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-subtle">
                Zatím žádné. Adresu uložíme při první objednávce.
              </p>
            )}
          </Card>
        </div>

        <Card icon={<Package />} title="Objednávky">
          {customer.orders.length ? (
            <>
              <OrdersTable orders={customer.orders} />
              {customer.ordersTotal > customer.orders.length && (
                <p className="mt-3 text-sm text-subtle">
                  Zobrazeno posledních {customer.orders.length} z{" "}
                  {customer.ordersTotal} objednávek.
                </p>
              )}
            </>
          ) : (
            <p className="text-subtle">Zatím jste nic neobjednali.</p>
          )}
        </Card>
      </div>
    </div>
  );
}

function Card({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border bg-card p-5 sm:p-6">
      <h2 className="mb-4 flex items-center gap-2 text-lg font-bold [&_svg]:size-5 [&_svg]:text-brand">
        {icon}
        {title}
      </h2>
      {children}
    </section>
  );
}

// Výchozí adresy nahoře
const sortAddresses = (addresses: CustomerAddress[]) =>
  [...addresses].sort(
    (a, b) =>
      Number(b.isDefaultShipping || b.isDefaultBilling) -
      Number(a.isDefaultShipping || a.isDefaultBilling),
  );

const countryName = (code: string) => {
  try {
    return new Intl.DisplayNames(["cs"], { type: "region" }).of(code) ?? code;
  } catch {
    return code;
  }
};

function AddressBlock({ address: a }: { address: CustomerAddress }) {
  const labels = [
    a.isDefaultShipping && "doručovací",
    a.isDefaultBilling && "fakturační",
  ].filter(Boolean);

  return (
    <address className="text-sm not-italic">
      {labels.length > 0 && (
        <p className="mb-1 text-xs font-semibold tracking-wide text-subtle uppercase">
          Výchozí {labels.join(" a ")}
        </p>
      )}
      <p className="font-semibold">
        {a.firstname} {a.lastname}
      </p>
      {a.company && <p>{a.company}</p>}
      <p>{a.street}</p>
      <p>
        {a.postcode} {a.city}
      </p>
      <p>{countryName(a.countryCode)}</p>
      {a.telephone && <p className="text-subtle">{a.telephone}</p>}
    </address>
  );
}

// Magento vrací datum v čase obchodu jako "2026-12-14 10:30:00"
const formatDate = (value: string) => {
  const date = new Date(value.replace(" ", "T"));
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("cs-CZ");
};

function OrdersTable({ orders }: { orders: CustomerOrder[] }) {
  return (
    <div className="-mx-1 overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b text-left text-subtle">
            <th className="px-1 py-2 font-medium">Číslo</th>
            <th className="px-1 py-2 font-medium">Datum</th>
            <th className="px-1 py-2 font-medium">Stav</th>
            <th className="px-1 py-2 text-right font-medium">Celkem</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.number} className="border-b last:border-0">
              <td className="px-1 py-2.5 font-semibold">{o.number}</td>
              <td className="px-1 py-2.5 whitespace-nowrap">
                {formatDate(o.date)}
              </td>
              <td className="px-1 py-2.5">{o.status}</td>
              <td className="px-1 py-2.5 text-right whitespace-nowrap">
                {formatPrice(o.total.value, o.total.currency)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AccountSkeleton() {
  return (
    <div className={cn(container, "animate-pulse")}>
      <div className="mb-6 h-12 w-56 rounded-lg bg-muted" />
      <div className="grid gap-6 lg:grid-cols-[1fr_2fr]">
        <div className="h-64 rounded-2xl bg-muted" />
        <div className="h-64 rounded-2xl bg-muted" />
      </div>
    </div>
  );
}
