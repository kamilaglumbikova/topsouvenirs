import { getMenu } from "@/lib/magento";
import { menuLayout } from "@/config/site";
import { SidebarMenu } from "@/components/layout/menu/sidebar-menu";

export async function PageShell({ children }: { children: React.ReactNode }) {
  if (menuLayout === "top") return <main className="flex-1">{children}</main>;

  const menu = await getMenu();
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 gap-8 px-4 py-6">
      <aside className="hidden w-66 shrink-0 lg:block">
        <div className="sticky top-23 flex max-h-[calc(100vh-7rem)] flex-col overflow-hidden rounded-2xl border bg-card">
          <SidebarMenu items={menu} />
        </div>
      </aside>
      <main className="min-w-0 flex-1">{children}</main>
    </div>
  );
}
