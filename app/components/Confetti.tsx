"use client";
import { useEffect, useState } from "react";

const COLORS = ["#ff4d8d", "#ffd6a5", "#ffe3ec", "#c77dff", "#ffb703", "#ff8fab"];

export default function Confetti({ pieces = 90 }: { pieces?: number }) {
  const [items, setItems] = useState<
    { left: number; w: number; h: number; c: string; dur: number; delay: number }[]
  >([]);
  useEffect(() => {
    setItems(
      Array.from({ length: pieces }, () => ({
        left: Math.random() * 100,
        w: 6 + Math.random() * 8,
        h: 10 + Math.random() * 10,
        c: COLORS[Math.floor(Math.random() * COLORS.length)],
        dur: 3.5 + Math.random() * 4,
        delay: Math.random() * 3,
      }))
    );
    const t = setTimeout(() => setItems([]), 11000);
    return () => clearTimeout(t);
  }, [pieces]);

  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden" aria-hidden>
      {items.map((p, i) => (
        <span
          key={i}
          className="absolute top-0 block rounded-[2px]"
          style={{
            left: `${p.left}%`,
            width: p.w,
            height: p.h,
            background: p.c,
            animation: `fall ${p.dur}s linear ${p.delay}s forwards`,
          }}
        />
      ))}
    </div>
  );
}
