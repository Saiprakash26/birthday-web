"use client";
import { useEffect, useState } from "react";

export default function Typewriter({ lines, speed = 45 }: { lines: string[]; speed?: number }) {
  const full = lines.join("\n");
  const [n, setN] = useState(0);

  useEffect(() => {
    if (n >= full.length) return;
    const t = setTimeout(() => setN((x) => x + 1), speed);
    return () => clearTimeout(t);
  }, [n, full, speed]);

  return (
    <p className="whitespace-pre-line text-lg leading-8 text-blush sm:text-xl sm:leading-9">
      {full.slice(0, n)}
      <span className="animate-blink text-rose">|</span>
    </p>
  );
}
