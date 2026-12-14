import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { Suspense } from "react";
import { getCmsPage, getStoreConfig } from "@/lib/magento";
import { pick, toDescription } from "@/lib/seo";
import { menuLayout } from "@/config/site";
import { cn } from "@/lib/utils";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";

// CMS stránky z Magenta na adrese /<url klíč>, např. /jak-nakupovat.
// Konkrétní routy (/cart, /search, …) mají přednost, sem padne jen zbytek.

export async function generateMetadata({
  params,
}: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = await getCmsPage(slug);
  if (!page) return {};

  return {
    title: pick(page.meta.title, page.title, page.heading),
    description: pick(page.meta.description) ?? toDescription(page.content),
    keywords: pick(page.meta.keywords),
    alternates: { canonical: `/${page.urlKey}` },
  };
}

const container = cn(menuLayout === "top" && "mx-auto max-w-7xl px-4 py-6");

export default function CmsPageRoute(props: PageProps<"/[slug]">) {
  return (
    <Suspense fallback={<CmsSkeleton />}>
      <CmsContent {...props} />
    </Suspense>
  );
}

async function CmsContent({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;

  // Úvodní stránka z Magenta je v Next homepage; 404 stránka z Magenta
  // se nemá dát otevřít jako běžná stránka
  const config = await getStoreConfig();
  if (slug === (config?.cms_home_page ?? "home")) permanentRedirect("/");
  if (slug === (config?.cms_no_route ?? "no-route")) notFound();

  const page = await getCmsPage(slug);
  if (!page) notFound();

  return (
    <div className={container}>
      <Breadcrumbs
        className="mb-3"
        items={[]}
        current={page.title || page.heading}
      />

      <article className="max-w-[75ch]">
        {page.heading && (
          <h1 className="mb-4 text-[clamp(30px,4vw,46px)] leading-[1.08] font-extrabold text-balance">
            {page.heading}
          </h1>
        )}
        <div
          className="cms-content"
          dangerouslySetInnerHTML={{ __html: page.content }}
        />
      </article>
    </div>
  );
}

function CmsSkeleton() {
  return (
    <div className={cn(container, "animate-pulse")}>
      <div className="mb-3 h-4 w-40 rounded bg-muted" />
      <div className="mb-4 h-11 w-80 rounded-lg bg-muted" />
      <div className="max-w-[75ch] space-y-2.5">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="h-4 rounded bg-muted" />
        ))}
      </div>
    </div>
  );
}
