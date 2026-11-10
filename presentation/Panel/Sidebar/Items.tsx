"use client";

import { useMemo, useState } from "react";
import {
  PanelSidebarList,
  type PanelSidebarRole,
} from "@/Domain/PanelSidebarList";
import SidebarItem from "./SidebarItem";
import { useSidebarPath } from "./SidebarWrapper";

type ItemsProps = {
  role?: PanelSidebarRole;
};

export default function Items({ role = "admin" }: ItemsProps) {
  const pathname = useSidebarPath();
  const current = pathname.split("/").filter(Boolean).at(-1) ?? "";
  const items = PanelSidebarList[role];

  const derivedOpenId = useMemo(
    () =>
      items.find((item) =>
        item.children?.some((child) => child.id === current),
      )?.id ?? null,
    [current, items],
  );

  const [openId, setOpenId] = useState<string | null>(derivedOpenId);
  const [prevDerivedOpenId, setPrevDerivedOpenId] = useState(derivedOpenId);

  if (derivedOpenId !== prevDerivedOpenId) {
    setPrevDerivedOpenId(derivedOpenId);
    setOpenId(derivedOpenId);
  }

  return (
    <nav className="sidebar-scroll mt-4 flex w-full flex-1 flex-col gap-1 overflow-y-auto px-1 pb-4">
      {items.map((item) => {
        const childSelected = item.children?.some(
          (child) => child.id === current,
        );
        const isOpen = openId === item.id;
        const isSelected = Boolean(childSelected);

        return (
          <div key={item.id} className="flex flex-col gap-1">
            <SidebarItem
              id={item.id}
              title={item.title}
              icon={item.icon}
              isSelected={isSelected}
              hasChildren={Boolean(item.children?.length)}
              isOpen={isOpen}
              onToggle={
                item.children?.length
                  ? () =>
                      setOpenId((currentOpenId) =>
                        currentOpenId === item.id ? null : item.id,
                      )
                  : undefined
              }
            />

            {item.children ? (
              <div
                className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="mr-5 flex flex-col gap-1 border-r border-white">
                    {item.children.map((child) => (
                      <SidebarItem
                        key={child.id}
                        id={child.id}
                        title={child.title}
                        icon={child.icon}
                        isSelected={child.id === current}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        );
      })}
    </nav>
  );
}
