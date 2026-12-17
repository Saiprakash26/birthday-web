"use client";

import { config } from "../lib/config";

const pad = (n: number) => String(n).padStart(2, "0");

export default function CountdownScreen({ remaining }: { remaining: number }) {
  const total = Math.max(0, Math.floor(remaining / 1000));
  const d = Math.floor(total / 86400);
  const h = Math.floor((total % 86400) / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;

  const units = [
    ...(d > 0 ? [{ label: "days", v: d }] : []),
    { label: "hours", v: h },
    { label: "minutes", v: m },
    { label: "seconds", v: s },
  ];

  return (
    <main className="relative z-10 flex min-h-screen flex-col items-center justify-center px-5 text-center">
      <div className="animate-beat text-6xl drop-shadow-[0_0_20px_rgba(255,77,141,0.8)]">💖</div>

      <h1 className="mt-6 font-script text-5xl leading-tight text-shine sm:text-7xl">
        Hey {config.nickname}...
      </h1>
      <p className="mt-4 max-w-md text-base text-blush/80 sm:text-lg">{config.teaser}</p>

      <div className="mt-10 flex gap-3 sm:gap-5" role="timer" aria-live="off">
        {units.map((u) => (
          <div
            key={u.label}
            className="flex w-[74px] flex-col items-center rounded-3xl border border-rose/40 bg-white/5 px-2 py-4 backdrop-blur sm:w-28 sm:py-6"
          >
            <span className="text-4xl font-extrabold tabular-nums text-gold sm:text-6xl">
              {pad(u.v)}
            </span>
            <span className="mt-1 text-xs text-blush/70 sm:text-sm">{u.label}</span>
          </div>
        ))}
      </div>

      <p className="mt-10 text-sm text-blush/60">
        Midnight 12:00 AM-ku indha page thaana open aagum. Ippo close pannama paathukonga 🌙
      </p>
    </main>
  );
}
