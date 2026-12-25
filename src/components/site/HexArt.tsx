import Image from "next/image";
import { cn } from "@/lib/utils";
import { Emblem } from "./Emblem";

/**
 * Honeycomb of hexagon tiles for the hero, in the spirit of the reference
 * site's 3D hex field. Some tiles hold brand illustrations, one holds the
 * emblem, the rest are glassy cells. Pure CSS, no WebGL.
 */
export function HexField({ images, className }: { images: string[]; className?: string }) {
  // Flat-top hex grid: column x step = 0.75w, odd columns offset by h/2.
  const W = 150;
  const H = 130;
  const cols = 6;
  const rows = 5;
  const filled: Record<string, number> = { "2-1": 0, "3-2": -1, "4-1": 1, "1-3": 2, "4-3": 3, "5-2": 4, "2-3": 5 };
  const cells: { c: number; r: number }[] = [];
  for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) cells.push({ c, r });
  return (
    <div className={cn("[perspective:1400px]", className)} aria-hidden="true">
      <div className="relative h-[700px] w-[860px] origin-center [transform:rotateX(38deg)_rotateZ(-14deg)] [transform-style:preserve-3d]">
        {cells.map(({ c, r }) => {
          const key = `${c}-${r}`;
          const slot = filled[key];
          const left = c * W * 0.75;
          const top = r * H + (c % 2 ? H / 2 : 0);
          const depth = ((c * 7 + r * 3) % 5) * 6;
          return (
            <div
              key={key}
              className="hex absolute p-[2px]"
              style={{
                left,
                top,
                width: W - 8,
                height: H - 6,
                transform: `translateZ(${depth}px)`,
                background: slot !== undefined ? "linear-gradient(140deg,#e8c66d,#8a650c)" : "linear-gradient(140deg,rgba(247,244,236,.22),rgba(247,244,236,.04))",
              }}
            >
              <div className="hex relative h-full w-full overflow-hidden bg-[radial-gradient(circle_at_30%_25%,#2c2d25,#111210_70%)]">
                {slot === -1 ? (
                  <div className="grid h-full w-full place-items-center bg-[radial-gradient(circle_at_50%_40%,#3a3220,#141410_70%)]">
                    <Emblem className="h-[70%] w-[70%]" ink="#F7F4EC" knock="#141410" />
                  </div>
                ) : slot !== undefined && images[slot] ? (
                  <Image src={images[slot]} alt="" fill sizes="160px" className="object-cover" />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-ivory/[0.06] to-transparent" />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Large hexagon photo with satellite hexes, used beside the introduction. */
export function HexCluster({ images, className }: { images: string[]; className?: string }) {
  return (
    <div className={cn("relative mx-auto aspect-[1.15] w-full max-w-[520px]", className)} aria-hidden="true">
      <div className="absolute inset-[10%_12%] rotate-0">
        <div className="hex absolute inset-0 bg-gradient-to-br from-gold via-gold-deep to-gold p-[7px] shadow-2xl">
          <div className="hex relative h-full w-full overflow-hidden bg-ink">
            {images[0] && <Image src={images[0]} alt="" fill sizes="420px" className="object-cover" />}
          </div>
        </div>
      </div>
      {[
        { i: 1, cls: "right-0 top-0 h-[24%] w-[21%]" },
        { i: 2, cls: "right-[-2%] top-[52%] h-[26%] w-[22%]" },
        { i: 3, cls: "left-0 bottom-[4%] h-[24%] w-[20%]" },
      ].map(({ i, cls }) => (
        <div key={i} className={cn("hex absolute bg-white p-[3px] shadow-lg", cls)}>
          <div className="hex relative h-full w-full overflow-hidden bg-ink">{images[i] && <Image src={images[i]} alt="" fill sizes="120px" className="object-cover" />}</div>
        </div>
      ))}
      <div className="hex absolute left-[2%] top-[4%] grid h-[22%] w-[19%] place-items-center bg-white shadow-lg ring-1 ring-line">
        <Emblem className="h-[55%] w-[55%]" ink="#111111" knock="#FFFFFF" />
      </div>
    </div>
  );
}
