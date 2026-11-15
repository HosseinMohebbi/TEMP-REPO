"use client";

import { useMemo, useState } from "react";
import {
  PanelSidebarList,
  type PanelSidebarRole,
} from "@/Domain/PanelSidebarList";
import type { PanelBasePath } from "@/Application/Auth/Utils/roleRoutes";
import SidebarItem from "./SidebarItem";
import { useSidebarPath } from "./SidebarWrapper";

type ItemsProps = {
  role: PanelSidebarRole;
  basePath: PanelBasePath;
};

function isPathActive(pathname: string, basePath: PanelBasePath, id: string) {
  if (id === "dashboard") {
    return pathname === basePath;
  }

  const segments = pathname.split("/").filter(Boolean);
  return segments.includes(id);
}

export default function Items({ role, basePath }: ItemsProps) {
  const pathname = useSidebarPath();
  const items = PanelSidebarList[role];

  const derivedOpenId = useMemo(
    () =>
      items.find((item) =>
        item.children?.some((child) =>
          isPathActive(pathname, basePath, child.id),
        ),
      )?.id ?? null,
    [pathname, items, basePath],
  );

  const [openId, setOpenId] = useState<string | null>(derivedOpenId);
  const [prevDerivedOpenId, setPrevDerivedOpenId] = useState(derivedOpenId);

  if (derivedOpenId !== prevDerivedOpenId) {
    setPrevDerivedOpenId(derivedOpenId);
    setOpenId(derivedOpenId);
  }

  return (
    <nav className="sidebar-scroll mt-4 flex w-full flex-1 flex-col gap-1 overflow-y-auto px-1 pb-2">
      {items.map((item) => {
        const childSelected = item.children?.some((child) =>
          isPathActive(pathname, basePath, child.id),
        );
        const isOpen = openId === item.id;
        const isSelected = item.children?.length
          ? Boolean(childSelected)
          : isPathActive(pathname, basePath, item.id);

        return (
          <div key={item.id} className="flex flex-col gap-1">
            <SidebarItem
              id={item.id}
              title={item.title}
              icon={item.icon}
              basePath={basePath}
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
                        basePath={basePath}
                        isSelected={isPathActive(
                          pathname,
                          basePath,
                          child.id,
                        )}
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
