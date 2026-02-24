"use client";

/**
 * Hero background: slow breathing animation (scale + opacity) combined with
 * scene crossfading and staggered opacity pulsing across layered flora elements.
 */

import React, { useEffect, useRef, useState } from "react";

const HERO_ASSETS = "/hero/ref-craft";

const ASSETS = [
  `${HERO_ASSETS}/HALF_ABSTRACT_FLORA_SET_09E.avif`,
  `${HERO_ASSETS}/SITE_FLORA_02.avif`,
  `${HERO_ASSETS}/abstract_flora_1_green.avif`,
  `${HERO_ASSETS}/abstract_flora_1_greenblue.avif`,
  `${HERO_ASSETS}/abstract_flora_2_green.avif`,
  `${HERO_ASSETS}/abstract_flora_2_greenblue.avif`,
  `${HERO_ASSETS}/abstract_flora_3_green.avif`,
  `${HERO_ASSETS}/abstract_flora_3_greenblue.avif`,
  `${HERO_ASSETS}/abstract_flora_4_green.avif`,
  `${HERO_ASSETS}/abstract_flora_4_greenblue.avif`,
  `${HERO_ASSETS}/abstract_flora_5_green.avif`,
  `${HERO_ASSETS}/abstract_flora_5_greenblue.avif`,
  `${HERO_ASSETS}/abstract_flora_6_green.avif`,
  `${HERO_ASSETS}/abstract_flora_6_greenblue.avif`,
  `${HERO_ASSETS}/abstract_flora_7_green.avif`,
  `${HERO_ASSETS}/abstract_flora_7_greenblue.avif`,
];

function rand(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function pickNextIndex(current: number): number {
  let next = Math.floor(Math.random() * ASSETS.length);
  while (next === current && ASSETS.length > 1) {
    next = Math.floor(Math.random() * ASSETS.length);
  }
  return next;
}

const FADE_MS = 8000; /* overlap window before next transition */
const HOLD_MS = 4000; /* shorter hold = new assets appear more often */

type HeroBackgroundProps = {
  mousePos?: { x: number; y: number } | null;
};

const LERP = 0.003; /* very slow smooth follow */

export default function HeroBackground({ mousePos }: HeroBackgroundProps) {
  const butterflyRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: 50, y: 50 });
  const targetRef = useRef({ x: 50, y: 50 });
  const rafRef = useRef<number | null>(null);

  targetRef.current = mousePos ?? { x: 50, y: 50 };

  useEffect(() => {
    const el = butterflyRef.current;
    if (!el) return;

    const tick = () => {
      const target = targetRef.current;
      const { x: cx, y: cy } = posRef.current;
      const dx = target.x - cx;
      const dy = target.y - cy;

      posRef.current = {
        x: cx + dx * LERP,
        y: cy + dy * LERP,
      };
      el.style.left = `${posRef.current.x}%`;
      el.style.top = `${posRef.current.y}%`;

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);
  const [activeLayer, setActiveLayer] = useState<"A" | "B">("A");
  const [hasBeenVisible, setHasBeenVisible] = useState({ A: true, B: false });
  const [layerA, setLayerA] = useState(() => ({
    index: 0,
    pos: { x: rand(35, 65), y: rand(40, 60) },
  }));
  const [layerB, setLayerB] = useState(() => ({
    index: pickNextIndex(0),
    pos: { x: rand(35, 65), y: rand(40, 60) },
  }));
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const layerARef = useRef(layerA);
  const layerBRef = useRef(layerB);
  const activeRef = useRef(activeLayer);
  layerARef.current = layerA;
  layerBRef.current = layerB;
  activeRef.current = activeLayer;

  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) {
      return;
    }

    const scheduleHold = () => {
      timeoutRef.current = window.setTimeout(() => {
        const active = activeRef.current;
        const incoming = active === "A" ? "B" : "A";
        const currentIndex = active === "A" ? layerARef.current.index : layerBRef.current.index;

        if (incoming === "B") {
          setLayerB({
            index: pickNextIndex(currentIndex),
            pos: { x: rand(30, 70), y: rand(35, 65) },
          });
        } else {
          setLayerA({
            index: pickNextIndex(currentIndex),
            pos: { x: rand(30, 70), y: rand(35, 65) },
          });
        }
        setActiveLayer(incoming);
        setHasBeenVisible((prev) => ({ ...prev, [incoming]: true }));
        timeoutRef.current = window.setTimeout(scheduleHold, FADE_MS + HOLD_MS);
      }, HOLD_MS);
    };

    timeoutRef.current = window.setTimeout(scheduleHold, HOLD_MS);
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  const aVisible = activeLayer === "A";
  const bVisible = activeLayer === "B";

  /* Reveal: flora expands from center with very soft, gradual edges */
  const maskReveal =
    "radial-gradient(ellipse var(--hero-flora-radius) var(--hero-flora-radius) at 50% 50%, black 0%, black 12%, rgba(0,0,0,0.9) 28%, rgba(0,0,0,0.7) 45%, rgba(0,0,0,0.5) 62%, rgba(0,0,0,0.28) 78%, rgba(0,0,0,0.1) 92%, transparent 100%)";

  /* Hide: bg colour overlay expands with very soft, gradual edges */
  const overlayMask =
    "radial-gradient(ellipse var(--hero-overlay-radius) var(--hero-overlay-radius) at 50% 50%, black 0%, black 12%, rgba(0,0,0,0.88) 30%, rgba(0,0,0,0.65) 52%, rgba(0,0,0,0.4) 72%, rgba(0,0,0,0.15) 90%, transparent 100%)";

  return (
    <div className="hero-bg-root absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[#1A2B1F]" />

      {/* Layer A: mask wrapper reveals inside-out; inner breathes */}
      <div
        className={`hero-flora-layer absolute ${aVisible ? "hero-flora-visible" : hasBeenVisible.A ? "hero-flora-hidden" : "hero-flora-never-shown"}`}
        style={{
          left: `${layerA.pos.x}%`,
          top: `${layerA.pos.y}%`,
          width: "190vmin",
          height: "190vmin",
          WebkitMaskImage: maskReveal,
          maskImage: maskReveal,
          transform: "translate(-50%, -50%)",
          zIndex: 1,
          pointerEvents: "none",
        } as React.CSSProperties}
      >
        <div
          className="hero-flora-breath hero-flora-breath-phase-0 absolute inset-0"
          style={{
            backgroundImage: `url(${ASSETS[layerA.index]})`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
            backgroundSize: "contain",
            filter: "blur(1px)",
          }}
        />
        <div
          className="hero-flora-overlay absolute inset-0"
          style={{
            backgroundColor: "#1A2B1F",
            WebkitMaskImage: overlayMask,
            maskImage: overlayMask,
          } as React.CSSProperties}
        />
      </div>

      {/* Layer B: mask wrapper reveals inside-out; inner breathes */}
      <div
        className={`hero-flora-layer absolute ${bVisible ? "hero-flora-visible" : hasBeenVisible.B ? "hero-flora-hidden" : "hero-flora-never-shown"}`}
        style={{
          left: `${layerB.pos.x}%`,
          top: `${layerB.pos.y}%`,
          width: "190vmin",
          height: "190vmin",
          WebkitMaskImage: maskReveal,
          maskImage: maskReveal,
          transform: "translate(-50%, -50%)",
          zIndex: 2,
          pointerEvents: "none",
        } as React.CSSProperties}
      >
        <div
          className="hero-flora-breath hero-flora-breath-phase-1 absolute inset-0"
          style={{
            backgroundImage: `url(${ASSETS[layerB.index]})`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
            backgroundSize: "contain",
            filter: "blur(1px)",
          }}
        />
        <div
          className="hero-flora-overlay absolute inset-0"
          style={{
            backgroundColor: "#1A2B1F",
            WebkitMaskImage: overlayMask,
            maskImage: overlayMask,
          } as React.CSSProperties}
        />
      </div>

      {/* Butterfly: smoothly follows cursor via lerp, no React re-renders */}
      <div
        ref={butterflyRef}
        className="hero-butterfly-wrapper absolute pointer-events-none"
        style={{
          zIndex: 5,
          left: "50%",
          top: "50%",
          width: "min(100vmin, 640px)",
          height: "min(100vmin, 640px)",
          transform: "translate(-50%, -50%)",
        }}
      >
        <video
          src="/hero/butterfly-nobg.webm"
          autoPlay
          loop
          muted
          playsInline
          className="hero-butterfly-video w-full h-full object-contain opacity-90"
        />
      </div>

      <div
        className="hero-vignette-pulse absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 88% 82% at 50% 48%, transparent 38%, rgba(0,0,0,0.4) 100%)",
        }}
      />

      <div
        className="absolute inset-0 opacity-[0.06] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: "url(/hero/noise.svg)",
          backgroundSize: "200px 200px",
          backgroundRepeat: "repeat",
        }}
      />
    </div>
  );
}
