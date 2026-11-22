import type { ComponentType } from "react";
import type { PanelSidebarIconName } from "@/Domain/PanelSidebarList";
import { BagIcon } from "@/presentation/Svgs/BagIcon";
import { CartIcon } from "@/presentation/Svgs/CartIcon";

type SidebarIconProps = {
  name: PanelSidebarIconName;
  className?: string;
};

type IconComponent = ComponentType<{ className?: string }>;

const iconPaths: Partial<Record<PanelSidebarIconName, string>> = {
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  people:
    "M16 20v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 20v-2a4 4 0 0 0-3-3.87M16 2.13a4 4 0 0 1 0 7.75",
  file: "M5 3h10l5 5v13H5zM15 3v5h5M8 13h9M8 17h9",
  help: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM9 9a3 3 0 0 1 6 0c0 2-3 2.5-3 5M12 18h.01",
  box: "m12 2 9 5-9 5-9-5 9-5ZM3 7v10l9 5 9-5V7M12 12v10",
  truck:
    "M1 5h14v12H1zM15 9h4l4 4v4h-8M5 17a2 2 0 1 0 4 0 2 2 0 0 0-4 0M17 17a2 2 0 1 0 4 0 2 2 0 0 0-4 0",
  gift: "M3 8h18v13H3zM12 8v13M3 12h18M12 8H8.5a2.5 2.5 0 1 1 2.5-2.5c0 1.3 1 2.5 1 2.5Zm0 0h3.5a2.5 2.5 0 1 0-2.5-2.5C13 6.8 12 8 12 8Z",
  chart: "M4 20V10M10 20V5M16 20v-8M22 20V3",
  settings:
    "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2",
  check: "m5 12 4 4L19 6",
  scan: "M4 8V4h4m8 0h4v4M4 16v4h4m8 0h4v-4M8 8v8m4-8v8m4-8v8",
  plus: "M12 5v14M5 12h14",
  download: "M12 3v13m-5-5 5 5 5-5M4 17v4h16v-4",
  shield: "M12 2 3 6v6c0 6 4 9 9 10 5-1 9-4 9-10V6l-9-4ZM8 12l3 3 5-6",
  wallet:
    "M2 5h20v16H2zM2 9V5a3 3 0 0 1 3-3h13M16 13h6v5h-6a2.5 2.5 0 0 1 0-5Z",
  edit: "M5 18v3h3L20 9a2 2 0 0 0-3-3L5 18Z",
};

const iconComponents: Partial<Record<PanelSidebarIconName, IconComponent>> = {
  bag: BagIcon,
  cart: CartIcon,
};

export default function SidebarIcon({ name, className }: SidebarIconProps) {
  const Icon = iconComponents[name];
  if (Icon) {
    return <Icon className={className} />;
  }

  const path = iconPaths[name];
  if (!path) {
    return null;
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d={path} />
    </svg>
  );
}
