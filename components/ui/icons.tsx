import {
  ArrowUpRight,
  BarChart3,
  Bot,
  BrainCircuit,
  Briefcase,
  CloudCog,
  Code2,
  DraftingCompass,
  Factory,
  Gauge,
  GraduationCap,
  Handshake,
  HeartPulse,
  Landmark,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export const iconMap: Record<string, LucideIcon> = {
  shield: ShieldCheck,
  gauge: Gauge,
  sparkles: Sparkles,
  handshake: Handshake,
  brain: BrainCircuit,
  agents: Bot,
  automation: Workflow,
  code: Code2,
  chart: BarChart3,
  cloud: CloudCog,
  health: HeartPulse,
  banking: Landmark,
  factory: Factory,
  architecture: DraftingCompass,
  retail: ShoppingBag,
  education: GraduationCap,
  logistics: Truck,
  enterprise: Briefcase,
};

export function getIcon(name: string): LucideIcon {
  return iconMap[name] ?? Sparkles;
}

export { ArrowUpRight };
