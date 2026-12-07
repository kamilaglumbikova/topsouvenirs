"use client";

import type { ReactNode } from "react";
import { Tabs } from "@base-ui/react/tabs";

// Záložky pod detailem. Obsah všech panelů je v HTML (keepMounted),
// aby popis viděly i vyhledávače.
export function ProductTabs({
  tabs,
}: {
  tabs: { value: string; label: string; content: ReactNode }[];
}) {
  if (!tabs.length) return null;

  return (
    <Tabs.Root defaultValue={tabs[0].value} className="mt-9">
      <Tabs.List className="mb-4 flex gap-1 overflow-x-auto border-b">
        {tabs.map((tab) => (
          <Tabs.Tab
            key={tab.value}
            value={tab.value}
            className="-mb-px cursor-pointer border-b-2 border-transparent px-3.5 py-2.5 font-semibold whitespace-nowrap text-subtle transition-colors hover:text-foreground data-active:border-brand data-active:text-foreground"
          >
            {tab.label}
          </Tabs.Tab>
        ))}
      </Tabs.List>
      {tabs.map((tab) => (
        <Tabs.Panel
          key={tab.value}
          value={tab.value}
          keepMounted
          className="max-w-[75ch] text-[17px] leading-relaxed outline-none"
        >
          {tab.content}
        </Tabs.Panel>
      ))}
    </Tabs.Root>
  );
}
