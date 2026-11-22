import type { FeatureIconName } from "@/Domain/Contents/FeatureIconName";
import {
  BarChart3,
  Building2,
  Gift,
  Heart,
  LayoutGrid,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";

const icons = {
  heart: Heart,
  grid: LayoutGrid,
  shield: ShieldCheck,
  chart: BarChart3,
  users: Users,
  gift: Gift,
  building: Building2,
} as const satisfies Record<FeatureIconName, LucideIcon>;

type FeatureIconProps = {
  name: FeatureIconName;
  className?: string;
};

export function FeatureIcon({ name, className = "size-5" }: FeatureIconProps) {
  const Icon = icons[name];
  return <Icon className={className} aria-hidden strokeWidth={1.75} />;
}
