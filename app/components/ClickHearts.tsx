"use client";
import { useEffect, useState } from "react";

type B = { id: number; x: number; y: number; parts: { dx: number; dy: number; ch: string }[] };

// Screen-la ethu tap pannalum heart burst aagum
export default function ClickHearts() {
  const [bursts, setBursts] = useState<B[]>([]);

  useEffect(() => {
    let id = 0;
    const onClick = (e: MouseEvent) => {
      const parts = Array.from({ length: 9 }, () => {
        const a = Math.random() * Math.PI * 2;
        const d = 50 + Math.random() * 80;
        return {
          dx: `${Math.cos(a) * d}px` as unknown as number,
          dy: `${Math.sin(a) * d - 30}px` as unknown as number,
          ch: ["💖", "❤", "💗", "✨"][Math.floor(Math.random() * 4)],
        };
      });
      const b = { id: id++, x: e.clientX, y: e.clientY, parts };
      setBursts((p) => [...p, b]);
      setTimeout(() => setBursts((p) => p.filter((x) => x.id !== b.id)), 1100);
    };
    window.addEventListener("click", onClick);
    return () => window.removeEventListener("click", onClick);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-50" aria-hidden>
      {bursts.map((b) =>
        b.parts.map((p, i) => (
          <span
            key={`${b.id}-${i}`}
            className="absolute text-xl"
            style={
              {
                left: b.x,
                top: b.y,
                "--dx": p.dx,
                "--dy": p.dy,
                animation: "burst 1s ease-out forwards",
              } as React.CSSProperties
            }
          >
            {p.ch}
          </span>
        ))
      )}
    </div>
  );
}
