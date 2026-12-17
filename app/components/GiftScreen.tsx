"use client";

import { config } from "../lib/config";

// Browser autoplay block pannum, so oru tap venum — adhukku idhu "gift box" moment
export default function GiftScreen({ onOpen }: { onOpen: () => void }) {
  return (
    <main className="relative z-10 flex min-h-screen flex-col items-center justify-center px-5 text-center">
      <button
        onClick={onOpen}
        aria-label="Open your surprise"
        className="group animate-beat text-[110px] leading-none drop-shadow-[0_0_30px_rgba(255,77,141,0.9)] sm:text-[150px]"
      >
        🎁
      </button>
      <h1 className="mt-6 font-script text-5xl text-shine sm:text-7xl">It&apos;s time, {config.nickname}!</h1>
      <p className="mt-3 text-blush/80">Midnight aaiduchu. Gift-a tap pannunga 💝</p>
      <button
        onClick={onOpen}
        className="mt-8 rounded-full bg-rose px-8 py-3 text-lg font-extrabold text-white shadow-[0_0_30px_rgba(255,77,141,0.6)] transition hover:scale-105 focus-visible:outline focus-visible:outline-4 focus-visible:outline-gold"
      >
        Open your surprise
      </button>
    </main>
  );
}
