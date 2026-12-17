"use client";
import { useEffect, useState } from "react";

type H = { left: number; size: number; dur: number; delay: number; ch: string };
const CH = ["❤", "💖", "💗", "💕", "✨", "🌸"];

export default function FloatingHearts({ count = 26 }: { count?: number }) {
  const [hearts, setHearts] = useState<H[]>([]);
  useEffect(() => {
    setHearts(
      Array.from({ length: count }, () => ({
        left: Math.random() * 100,
        size: 14 + Math.random() * 28,
        dur: 9 + Math.random() * 10,
        delay: -Math.random() * 18,
        ch: CH[Math.floor(Math.random() * CH.length)],
      }))
    );
  }, [count]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      {hearts.map((h, i) => (
        <span
          key={i}
          className="absolute bottom-[-40px] select-none opacity-0"
          style={{
            left: `${h.left}%`,
            fontSize: h.size,
            animation: `floatUp ${h.dur}s linear ${h.delay}s infinite`,
            color: "#ff4d8d",
            filter: "drop-shadow(0 0 8px rgba(255,77,141,.6))",
          }}
        >
          {h.ch}
        </span>
      ))}
    </div>
  );
}
