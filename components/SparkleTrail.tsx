"use client";

import { useEffect, useState } from "react";

type Spark = { id: number; x: number; y: number };

export function SparkleTrail() {
  const [sparks, setSparks] = useState<Spark[]>([]);

  useEffect(() => {
    let id = 0;
    const onMove = (e: MouseEvent) => {
      const nx = id++;
      setSparks((prev) => {
        const next = [...prev, { id: nx, x: e.clientX, y: e.clientY }];
        return next.slice(-28);
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useEffect(() => {
    const t = window.setInterval(() => {
      setSparks((p) => p.slice(Math.max(0, p.length - 18)));
    }, 120);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-50" aria-hidden>
      {sparks.map((s) => (
        <span
          key={s.id}
          className="absolute h-2 w-2 animate-pulse rounded-full bg-white/90 shadow-[0_0_12px_#fff]"
          style={{
            left: s.x,
            top: s.y,
            transform: "translate(-50%, -50%)",
          }}
        />
      ))}
    </div>
  );
}
