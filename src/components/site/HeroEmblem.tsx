"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useMotionTemplate,
  animate,
} from "framer-motion";
import { BossPath, EMBLEM, ShieldPath, SpearPath } from "./Emblem";

const INK = "#F7F4EC"; // emblem drawn in ivory on the obsidian hero
const GOLD = "#D3A02A";
const KNOCK = "#0E0F0C";
const VB = "-110 -110 220 220";

/**
 * Hero emblem: the shield and the two spears are separate layers in a 3D
 * scene. The shield sways on its own axis with perspective and a moving
 * specular highlight; each spear drifts independently and answers the
 * pointer with more parallax than the shield. Respects reduced motion.
 */
export function HeroEmblem() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [salute, setSalute] = useState(0);

  // Pointer position, normalised to -1..1
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 18, mass: 0.8 });
  const sy = useSpring(py, { stiffness: 60, damping: 18, mass: 0.8 });

  const tiltY = useTransform(sx, [-1, 1], [-12, 12]);
  const tiltX = useTransform(sy, [-1, 1], [9, -9]);
  const spearShiftX = useTransform(sx, [-1, 1], [-10, 10]);
  const spearShiftY = useTransform(sy, [-1, 1], [-8, 8]);
  const lightX = useTransform(sx, [-1, 1], [28, 72]);
  const lightY = useTransform(sy, [-1, 1], [22, 70]);
  const light = useMotionTemplate`radial-gradient(circle at ${lightX}% ${lightY}%, rgba(255,236,190,.28), rgba(255,236,190,0) 46%)`;

  // Idle sway of the shield (independent of pointer)
  const sway = useMotionValue(0);
  useEffect(() => {
    if (reduce) return;
    const c = animate(sway, [-7, 7], { duration: 7.5, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" });
    return () => c.stop();
  }, [reduce, sway]);
  const shieldRotY = useTransform(sway, (s) => s);

  useEffect(() => {
    if (reduce) return;
    const el = ref.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      px.set(Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2)));
      py.set(Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2)));
    };
    const onLeave = () => {
      px.set(0);
      py.set(0);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [reduce, px, py]);

  const enter = (delay: number) => (reduce ? { duration: 0 } : { duration: 1.6, delay, ease: [0.16, 1, 0.3, 1] as const });

  const spear = (rotate: number, delay: number, driftDur: number) => (
    <motion.svg viewBox={VB} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
      <motion.g
        initial={reduce ? false : { opacity: 0, rotate: rotate * 0.55, y: 70 }}
        animate={{ opacity: 1, rotate: 0, y: 0 }}
        transition={enter(delay)}
      >
        <motion.g
          animate={
            reduce
              ? undefined
              : { rotate: [0, rotate > 0 ? 1.6 : -1.6, 0], y: salute ? [0, -9, 0] : [0, -2.5, 0] }
          }
          transition={reduce ? undefined : salute ? { duration: 0.7, ease: "easeOut" } : { duration: driftDur, repeat: Infinity, ease: "easeInOut", delay: 1.8 }}
          key={salute}
        >
          <SpearPath ink={INK} gold={GOLD} knock={KNOCK} rotate={rotate} />
        </motion.g>
      </motion.g>
    </motion.svg>
  );

  return (
    <div
      ref={ref}
      className="relative mx-auto aspect-square w-[min(84vw,520px)] select-none [perspective:1400px]"
      onClick={() => !reduce && setSalute((n) => n + 1)}
    >
      {/* Orbit rings behind the emblem */}
      <motion.svg
        viewBox="-300 -300 600 600"
        className="pointer-events-none absolute -inset-[30%] h-[160%] w-[160%] overflow-visible"
        aria-hidden="true"
        initial={reduce ? false : { opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1, rotate: reduce ? 0 : 360 }}
        transition={reduce ? { duration: 0 } : { opacity: { duration: 2 }, scale: { duration: 2 }, rotate: { duration: 240, repeat: Infinity, ease: "linear" } }}
      >
        <circle r="290" fill="none" stroke="rgba(247,244,236,.06)" />
        <circle r="232" fill="none" stroke="rgba(247,244,236,.08)" strokeDasharray="2 10" />
        <circle r="176" fill="none" stroke="rgba(211,160,42,.22)" strokeDasharray="1 5" />
        {Array.from({ length: 48 }).map((_, i) => (
          <line key={i} x1="0" y1={-258} x2="0" y2={i % 4 === 0 ? -246 : -252} stroke={i % 12 === 0 ? "rgba(211,160,42,.65)" : "rgba(247,244,236,.18)"} strokeWidth={i % 12 === 0 ? 2 : 1} transform={`rotate(${i * 7.5})`} />
        ))}
      </motion.svg>

      {/* Soft gold halo */}
      <div className="pointer-events-none absolute inset-[18%] rounded-full bg-gold/20 blur-[70px]" aria-hidden="true" />

      {/* 3D scene */}
      <motion.div className="absolute inset-0 [transform-style:preserve-3d]" style={reduce ? undefined : { rotateX: tiltX, rotateY: tiltY }}>
        {/* Shield layer */}
        <motion.div
          className="absolute inset-0 [transform-style:preserve-3d]"
          style={reduce ? undefined : { rotateY: shieldRotY }}
          initial={reduce ? false : { opacity: 0, scale: 0.6, rotateZ: -60 }}
          animate={{ opacity: 1, scale: 1, rotateZ: 0 }}
          transition={enter(0.1)}
        >
          <svg viewBox={VB} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
            <defs>
              <radialGradient id="hx-disc" cx="40%" cy="35%" r="70%">
                <stop offset="0" stopColor="#2b2c25" />
                <stop offset="1" stopColor="#0E0F0C" />
              </radialGradient>
            </defs>
            <circle r={EMBLEM.ringR + EMBLEM.ringW / 2} fill="url(#hx-disc)" />
            <ShieldPath ink={INK} />
          </svg>
          {/* Specular light that follows the pointer */}
          <motion.div className="absolute rounded-full mix-blend-screen" style={{ inset: "26.5%", background: light }} />
          {/* Rim depth: a second ring offset behind */}
          <svg viewBox={VB} className="absolute inset-0 h-full w-full overflow-visible opacity-40 [transform:translateZ(-14px)]" aria-hidden="true">
            <circle r={EMBLEM.ringR} fill="none" stroke={GOLD} strokeWidth={EMBLEM.ringW * 0.6} />
          </svg>
        </motion.div>

        {/* Spears: own layers, closer to the viewer, independent drift */}
        <motion.div className="absolute inset-0" style={reduce ? undefined : { x: spearShiftX, y: spearShiftY, z: 90, scale: 0.94 }}>
          {spear(-45, 0.55, 6.2)}
        </motion.div>
        <motion.div className="absolute inset-0" style={reduce ? undefined : { x: spearShiftX, y: spearShiftY, z: 98, scale: 0.935 }}>
          {spear(45, 0.75, 7.4)}
        </motion.div>

        {/* Boss */}
        <motion.div className="absolute inset-0" style={reduce ? undefined : { x: spearShiftX, y: spearShiftY, z: 120, scale: 0.92 }}>
          <motion.svg
            viewBox={VB}
            className="absolute inset-0 h-full w-full overflow-visible"
            aria-hidden="true"
            initial={reduce ? false : { scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={reduce ? { duration: 0 } : { delay: 1.4, type: "spring", stiffness: 220, damping: 14 }}
          >
            <motion.circle
              r={EMBLEM.bossR + 6}
              fill="none"
              stroke={GOLD}
              strokeWidth="1"
              animate={reduce ? undefined : { r: [EMBLEM.bossR + 4, EMBLEM.bossR + 16], opacity: [0.7, 0] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeOut", delay: 2 }}
            />
            <BossPath gold={GOLD} knock={KNOCK} />
          </motion.svg>
        </motion.div>
      </motion.div>
      <span className="sr-only">The HimiloX emblem: a round shield crossed by two spears.</span>
    </div>
  );
}
