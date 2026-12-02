"use client";

import { useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { UserRole } from "@/Application/Domain/Enums/UserRole";
import {
  getSidebarItemsForRole,
  getSidebarItemsForUserRoles,
  type PanelSidebarRole,
} from "@/Domain/PanelSidebarList";
import SidebarItem from "./SidebarItem";

type ItemsProps = {
  role: PanelSidebarRole;
  userRoles?: string[];
};

function sidebarRoleToUserRoles(role: PanelSidebarRole): UserRole[] {
  switch (role) {
    case "admin":
      return [UserRole.ADMIN];
    case "warehouse":
      return [UserRole.STOCK_KEEPER];
    case "group":
      return [UserRole.GroupPeople];
    case "donor":
      return [UserRole.SUPPLIER];
    case "sponsor":
      return [UserRole.FUNDER];
    default:
      return [];
  }
}

function isPathActive(pathname: string, path?: string) {
  if (!path) {
    return false;
  }

  if (path === "/panel") {
    return pathname === "/panel";
  }

  return pathname === path || pathname.startsWith(`${path}/`);
}

export default function Items({ role, userRoles }: ItemsProps) {
  const pathname = usePathname();
  const items = useMemo(() => {
    // نقش‌های JWT معیار اصلی‌اند؛ حتی اگر خالی باشند نباید با نقش سایدبار پر شوند
    if (userRoles !== undefined) {
      const fromRoles = getSidebarItemsForUserRoles(userRoles);
      if (fromRoles.length > 0) {
        return fromRoles;
      }
    }

    const fallbackRoles = sidebarRoleToUserRoles(role);
    if (fallbackRoles.length > 0) {
      const fromFallback = getSidebarItemsForUserRoles(fallbackRoles);
      if (fromFallback.length > 0) {
        return fromFallback;
      }
    }

    return getSidebarItemsForRole(role);
  }, [role, userRoles]);

  const derivedOpenId = useMemo(
    () =>
      items.find((item) =>
        item.children?.some((child) => isPathActive(pathname, child.path)),
      )?.id ?? null,
    [pathname, items],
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
          isPathActive(pathname, child.path),
        );
        const isOpen = openId === item.id;
        const isSelected = item.children?.length
          ? Boolean(childSelected)
          : isPathActive(pathname, item.path);

        return (
          <div key={item.id} className="flex flex-col gap-1">
            <SidebarItem
              title={item.title}
              icon={item.icon}
              path={item.path}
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
                        title={child.title}
                        icon={child.icon}
                        path={child.path}
                        isSelected={isPathActive(pathname, child.path)}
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
