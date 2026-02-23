'use client';

import { useEffect, useState, useRef } from 'react';

export default function CursorTrail({ isActive }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const targetPosition = useRef({ x: 0, y: 0 });
  const rafRef = useRef(null);

  useEffect(() => {
    if (!isActive) {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      return;
    }

    // Track target mouse position
    const handleMouseMove = (e) => {
      targetPosition.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Smooth physics-based animation
    const animate = () => {
      setPosition((prev) => {
        const dx = targetPosition.current.x - prev.x;
        const dy = targetPosition.current.y - prev.y;
        
        // Spring physics: smooth easing with velocity
        const spring = 0.08; // Lower = smoother, slower
        const friction = 0.8; // Damping factor
        
        const newX = prev.x + dx * spring;
        const newY = prev.y + dy * spring;
        
        return { x: newX, y: newY };
      });

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [isActive]);

  return (
    <div
      style={{
        position: 'fixed',
        left: position.x,
        top: position.y,
        width: 120,
        height: 120,
        borderRadius: '50%',
        border: '2px solid #fff',
        background: 'transparent',
        pointerEvents: 'none',
        transform: 'translate(-50%, -50%)',
        zIndex: 99999,
        opacity: isActive ? 1 : 0,
        transition: 'opacity 450ms cubic-bezier(0.16, 1, 0.3, 1)',
        mixBlendMode: 'difference',
        isolation: 'isolate',
      }}
    />
  );
}
