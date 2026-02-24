"use client";

import React, { useEffect, useRef, useState } from "react";

const LERP = 0.003;

type ButterflyFollowerProps = {
  containerRef: React.RefObject<HTMLElement | null>;
};

export default function ButterflyFollower({ containerRef }: ButterflyFollowerProps) {
  const butterflyRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: 50, y: 50 });
  const targetRef = useRef({ x: 50, y: 50 });
  const rafRef = useRef<number | null>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number } | null>(null);

  targetRef.current = mousePos ?? { x: 50, y: 50 };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setMousePos({ x, y });
    };

    const handleMouseLeave = () => setMousePos(null);

    container.addEventListener("mousemove", handleMouseMove);
    container.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      container.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [containerRef]);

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

  return (
    <div
      ref={butterflyRef}
      className="absolute pointer-events-none overflow-hidden"
      style={{
        left: "50%",
        top: "50%",
        width: "min(100vmin, 640px)",
        height: "min(100vmin, 640px)",
        transform: "translate(-50%, -50%)",
        zIndex: 1,
      }}
    >
      <video
        src="/hero/butterfly-nobg.webm"
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-contain opacity-90"
      />
    </div>
  );
}
