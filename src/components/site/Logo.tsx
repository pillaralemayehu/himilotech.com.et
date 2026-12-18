import { Emblem } from "./Emblem";
import { cn } from "@/lib/utils";

/**
 * Vector lockup of the official logo: "Himil" + the shield-and-spears emblem
 * (which reads as the "oX"), with "Technologies PLC" beneath. Colours adapt
 * to light/dark surfaces; proportions follow the supplied artwork.
 */
export function Logo({
  tone = "dark",
  showSuffix = true,
  customSrc,
  className,
  suffix = "Technologies PLC",
}: {
  tone?: "dark" | "light";
  showSuffix?: boolean;
  customSrc?: string;
  className?: string;
  suffix?: string;
}) {
  if (customSrc) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={customSrc} alt="HimiloX Technologies PLC" className={cn("h-11 w-auto", className)} />;
  }
  const ink = tone === "dark" ? "#111111" : "#F7F4EC";
  const knock = tone === "dark" ? "#F7F4EC" : "#0E0F0C";
  return (
    <span className={cn("inline-flex flex-col items-center leading-none", className)} aria-label={`HimiloX ${suffix}`} role="img">
      <span className="flex items-center" style={{ color: ink }} aria-hidden="true">
        <span className="font-logo text-[1.9em] font-medium tracking-[-0.01em]" style={{ lineHeight: 1 }}>
          Himil
        </span>
        <Emblem className="-ml-[0.02em] h-[2.05em] w-[2.05em] -translate-y-[0.06em]" ink={ink} knock={knock} />
      </span>
      {showSuffix && (
        <span aria-hidden="true" className="mt-[0.2em] font-logo text-[0.5em] tracking-[0.36em] pl-[0.36em]" style={{ color: tone === "dark" ? "#4a4a4a" : "#bdb8ab" }}>
          {suffix}
        </span>
      )}
    </span>
  );
}
