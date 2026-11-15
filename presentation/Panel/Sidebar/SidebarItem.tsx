"use client";

import Link from "next/link";
import type { PanelSidebarIconName } from "@/Domain/PanelSidebarList";
import type { PanelBasePath } from "@/Application/Auth/Utils/roleRoutes";
import SidebarIcon from "./SidebarIcon";

type SidebarItemProps = {
  id: string;
  title: string;
  icon: PanelSidebarIconName;
  basePath: PanelBasePath;
  isSelected?: boolean;
  hasChildren?: boolean;
  isOpen?: boolean;
  onToggle?: () => void;
};

const itemClassName = (isSelected: boolean) =>
  [
    "flex w-full cursor-pointer items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-white",
    isSelected ? "bg-white/15" : "hover:bg-white/10",
  ].join(" ");

export default function SidebarItem({
  id,
  title,
  icon,
  basePath,
  isSelected = false,
  hasChildren = false,
  isOpen = false,
  onToggle,
}: SidebarItemProps) {
  const href = id === "dashboard" ? basePath : `${basePath}/${id}`;

  const content = (
    <>
      <SidebarIcon name={icon} className="size-5 shrink-0" />
      <span className="flex-1 text-start">{title}</span>
      {hasChildren ? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`size-4 shrink-0 transition-transform duration-200 ${isOpen ? "-rotate-90" : "rotate-90"}`}
          aria-hidden
        >
          <path d="m9 18 6-6-6-6" />
        </svg>
      ) : null}
    </>
  );

  if (hasChildren) {
    return (
      <button
        type="button"
        onClick={onToggle}
        className={itemClassName(isSelected)}
      >
        {content}
      </button>
    );
  }

  return (
    <Link href={href} className={itemClassName(isSelected)}>
      {content}
    </Link>
  );
}
