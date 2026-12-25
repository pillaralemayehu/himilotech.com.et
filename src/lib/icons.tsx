import * as L from "lucide-react";
import type { LucideIcon } from "lucide-react";

/** Icons administrators can pick in the CMS. Keys are stored in the database. */
export const ICONS = {
  Brain: L.Brain, Code: L.Code, Smartphone: L.Smartphone, Globe: L.Globe, Workflow: L.Workflow,
  RefreshCw: L.RefreshCw, UserCog: L.UserCog, ChartLine: L.ChartLine, Layers: L.Layers, Handshake: L.Handshake,
  Heart: L.Heart, Target: L.Target, Lightbulb: L.Lightbulb, PenTool: L.PenTool, GitBranch: L.GitBranch,
  Rocket: L.Rocket, Shield: L.Shield, ShieldCheck: L.ShieldCheck, Users: L.Users, Building2: L.Building2,
  Landmark: L.Landmark, Factory: L.Factory, Truck: L.Truck, HeartPulse: L.HeartPulse, GraduationCap: L.GraduationCap,
  Banknote: L.Banknote, Camera: L.Camera, ClipboardCheck: L.ClipboardCheck, Palette: L.Palette, Video: L.Video, Cpu: L.Cpu, Cloud: L.Cloud, Lock: L.Lock, Sparkles: L.Sparkles, Compass: L.Compass,
  Award: L.Award, Clock: L.Clock, Database: L.Database, Server: L.Server, Wheat: L.Wheat, Radio: L.Radio, Scale: L.Scale,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof ICONS;
export const ICON_NAMES = Object.keys(ICONS) as IconName[];

export function Icon({ name, className, strokeWidth = 1.6 }: { name?: string | null; className?: string; strokeWidth?: number }) {
  const C = (name && (ICONS as Record<string, LucideIcon>)[name]) || L.Sparkles;
  return <C className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
