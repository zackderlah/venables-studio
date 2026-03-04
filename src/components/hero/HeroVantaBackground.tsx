"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Script from "next/script";

const THREE_CDN = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js";
const VANTA_CDN = "https://cdnjs.cloudflare.com/ajax/libs/vanta/0.5.23/vanta.birds.min.js";
const VANTA_EL_ID = "hero-vanta";

export default function HeroVantaBackground() {
  const vantaRef = useRef<{ destroy: () => void } | null>(null);
  const [vantaReady, setVantaReady] = useState(false);

  const initVanta = useCallback(() => {
    if (typeof window === "undefined") return;
    const win = window as unknown as { VANTA?: { BIRDS: (opts: object) => { destroy: () => void } }; THREE?: object };
    const VANTA = win.VANTA;
    const THREE = win.THREE;
    const el = document.getElementById(VANTA_EL_ID);

    if (!VANTA || !THREE || !el) return;

    if (vantaRef.current) {
      vantaRef.current.destroy();
      vantaRef.current = null;
    }

    vantaRef.current = VANTA.BIRDS({
      el: `#${VANTA_EL_ID}`,
      mouseControls: true,
      touchControls: true,
      gyroControls: false,
      minHeight: 200,
      minWidth: 200,
      scale: 1,
      scaleMobile: 1,
      backgroundColor: 0x111111,
      color1: 0x5da3b9,
      color2: 0x1b00c3,
      birdSize: 4,
      wingSpan: 40,
      speedLimit: 3,
      separation: 100,
      alignment: 1,
      cohesion: 82,
      quantity: 3,
    }) as { destroy: () => void };
  }, []);

  useEffect(() => {
    if (!vantaReady) return;
    // Slight delay so container has dimensions
    const t = setTimeout(initVanta, 150);
    return () => {
      clearTimeout(t);
      if (vantaRef.current) {
        vantaRef.current.destroy();
        vantaRef.current = null;
      }
    };
  }, [vantaReady, initVanta]);

  // Re-check when scripts may already be cached (e.g. after navigating back from another page)
  // Must wait for BOTH THREE and VANTA - Vanta depends on Three.js
  useEffect(() => {
    const checkReady = () => {
      const win = window as unknown as { VANTA?: object; THREE?: object };
      return !!win.VANTA && !!win.THREE;
    };
    if (checkReady()) {
      setVantaReady(true);
      return;
    }
    const interval = setInterval(() => {
      if (checkReady()) {
        setVantaReady(true);
        clearInterval(interval);
      }
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <Script
        src={THREE_CDN}
        strategy="afterInteractive"
        onLoad={() => {
          // Load Vanta only after Three.js is ready - it depends on THREE.PerspectiveCamera etc.
          const s = document.createElement("script");
          s.src = VANTA_CDN;
          s.async = false;
          s.onload = () => {
            if ((window as unknown as { THREE?: object }).THREE) {
              setVantaReady(true);
            }
          };
          document.body.appendChild(s);
        }}
      />
      <div
        id={VANTA_EL_ID}
        className="absolute inset-0 w-full h-full min-w-[200px] min-h-[200px]"
        style={{ zIndex: 0 }}
      />
    </>
  );
}
