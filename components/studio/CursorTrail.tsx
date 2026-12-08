"use client";

import { useEffect, useRef, useState } from "react";

// Same mouse trail as the portfolio: small coloured dots that shrink and fade.
const trailColors = ["#F38181", "#FCE38A", "#EAFFD0", "#95E1D3"];

type Dot = { id: number; x: number; y: number; color: string; size: number; opacity: number };

export default function CursorTrail() {
  const [dots, setDots] = useState<Dot[]>([]);
  const nextId = useRef(0);

  useEffect(() => {
    // Skip on touch-only devices and for visitors who prefer less motion.
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const handleMouseMove = (event: MouseEvent) => {
      const dot: Dot = {
        id: nextId.current++,
        x: event.clientX,
        y: event.clientY,
        color: trailColors[Math.floor(Math.random() * trailColors.length)],
        size: Math.random() * 8 + 5,
        opacity: 1,
      };
      setDots((previous) => {
        const updated = [...previous, dot];
        return updated.length > 30 ? updated.slice(1) : updated;
      });
    };

    let frame: number;
    const animate = () => {
      setDots((previous) =>
        previous.length === 0
          ? previous
          : previous
              .map((dot) => ({ ...dot, opacity: dot.opacity - 0.03, size: dot.size * 0.95 }))
              .filter((dot) => dot.opacity > 0.05),
      );
      frame = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove);
    frame = requestAnimationFrame(animate);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden="true" style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 9999 }}>
      {dots.map((dot) => (
        <div
          key={dot.id}
          style={{
            position: "absolute",
            left: dot.x,
            top: dot.y,
            width: dot.size,
            height: dot.size,
            backgroundColor: dot.color,
            opacity: dot.opacity,
            borderRadius: "50%",
            transform: "translate(-50%, -50%)",
          }}
        />
      ))}
    </div>
  );
}
