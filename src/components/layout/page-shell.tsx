import { getMenu } from "@/lib/magento";
import { menuLayout } from "@/config/site";
import { SidebarMenu } from "@/components/layout/menu/sidebar-menu";

// Obal obsahu stránky. Ve variantě "left" přidá levý sloupec s menu (od lg výš).
export async function PageShell({ children }: { children: React.ReactNode }) {
  if (menuLayout === "top") return <main className="flex-1">{children}</main>;

  const menu = await getMenu();
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 gap-8 px-4 py-6">
      <aside className="hidden w-60 shrink-0 lg:block">
        <div className="sticky top-4 max-h-[calc(100vh-2rem)] overflow-y-auto pr-2">
          <SidebarMenu items={menu} />
        </div>
      </aside>
      <main className="min-w-0 flex-1">{children}</main>
    </div>
  );
}
