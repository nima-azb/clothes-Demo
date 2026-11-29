"use client";

import * as React from "react";
import { cn } from "../utils/cn";

export interface TabItem {
  id: string;
  label: string;
  content: React.ReactNode;
}

export interface TabsProps {
  items: TabItem[];
  defaultTabId?: string;
  className?: string;
}

/**
 * Accessible Tabs organism for product descriptions, reviews, and specification panels.
 */
export function Tabs({ items, defaultTabId, className }: TabsProps) {
  const [activeId, setActiveId] = React.useState(defaultTabId || items[0]?.id || "");
  const activeItem = items.find((item) => item.id === activeId) || items[0];

  if (!items.length) return null;

  return (
    <div className={cn("w-full", className)}>
      <div
        role="tablist"
        className="flex items-center gap-6 border-b border-border overflow-x-auto"
      >
        {items.map((item) => {
          const isActive = item.id === activeItem?.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(item.id)}
              className={cn(
                "relative pb-3 text-sm font-medium whitespace-nowrap transition-colors cursor-pointer",
                isActive
                  ? "text-foreground after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      <div role="tabpanel" className="pt-5">
        {activeItem?.content}
      </div>
    </div>
  );
}
