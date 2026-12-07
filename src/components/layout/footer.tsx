import Link from "next/link";
import { siteInfo } from "@/config/site";
import { SiteLogo } from "@/components/layout/site-logo";

const { phone, email, openingHours, footer } = siteInfo;

export function Footer() {
  return (
    <footer className="mt-10 border-t bg-soft">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-9 text-[15px] md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="col-span-2 md:col-span-1">
          <Link href="/" className="inline-block" aria-label={siteInfo.name}>
            <SiteLogo />
          </Link>
          <p className="mt-3 max-w-[36ch] text-subtle">{footer.description}</p>
        </div>

        {footer.columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h3 className="mb-2.5 text-[15px] font-bold">{column.title}</h3>
            <ul className="space-y-1.5">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-subtle hover:text-brand"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div>
          <h3 className="mb-2.5 text-[15px] font-bold">Kontakt</h3>
          <ul className="space-y-1.5 text-subtle">
            <li>
              <a
                href={`tel:${phone.replace(/\s/g, "")}`}
                className="hover:text-brand"
              >
                {phone}
              </a>
            </li>
            <li>{openingHours}</li>
            <li>
              <a href={`mailto:${email}`} className="hover:text-brand">
                {email}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
