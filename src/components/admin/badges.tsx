import { cn } from "@/lib/utils";

const S: Record<string, string> = { NEW: "bg-gold/20 text-gold-deep", IN_PROGRESS: "bg-blue-50 text-blue-800", RESOLVED: "bg-emerald-50 text-emerald-800", ARCHIVED: "bg-stone/60 text-mute" };
const T: Record<string, string> = { CONTACT: "Contact", SERVICE_REQUEST: "Service request", CAREER: "Career" };

export function StatusBadge({ status }: { status: string }) {
  return <span className={cn("rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold", S[status])}>{status.replace("_", " ").toLowerCase()}</span>;
}
export function TypeBadge({ type }: { type: string }) {
  return <span className="rounded-full border border-stone px-2.5 py-0.5 text-[11.5px] font-medium text-mute">{T[type] ?? type}</span>;
}
export const TYPE_LABELS = T;
