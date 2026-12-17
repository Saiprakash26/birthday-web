
"use client";

import Image from "next/image";
import Confetti from "./Confetti";
import FloatingHearts from "./FloatingHearts";
import Typewriter from "./Typewriter";
import MusicPlayer from "./MusicPlayer";
import { config } from "../lib/config";

export default function BirthdayScreen() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#160711] pb-36 text-white">

      {/* ALWAYS ANIMATED BACKGROUND */}
      <FloatingHearts count={35} />
      <Confetti />

      {/* BACKGROUND GLOW */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-pink-600/15 blur-[120px]" />
        <div className="absolute -right-40 top-[40%] h-96 w-96 rounded-full bg-rose-500/15 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-purple-600/10 blur-[120px]" />
      </div>

      {/* HERO SECTION */}
      <section className="relative z-10 flex min-h-screen flex-col items-center justify-center px-5 py-20 text-center">

        <div className="mb-6 flex items-center gap-3">
          <span className="h-px w-10 bg-pink-400/60" />
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-pink-300">
            A Special Day For You
          </p>
          <span className="h-px w-10 bg-pink-400/60" />
        </div>

        {/* MAIN PHOTO */}
        <div className="relative mb-9">
          <div className="absolute -inset-5 animate-pulse rounded-full bg-pink-500/20 blur-2xl" />

          <div className="relative h-64 w-64 overflow-hidden rounded-full border-[5px] border-pink-300/70 shadow-[0_0_60px_rgba(244,63,94,0.4)] sm:h-80 sm:w-80">
            <Image
              src={config.mainPhoto}
              alt={`${config.name}'s photo`}
              fill
              priority
              sizes="(max-width: 640px) 256px, 320px"
              className="object-cover"
            />
          </div>

          <span className="absolute -right-5 top-5 animate-bounce text-4xl">
            💖
          </span>
          <span className="absolute -bottom-2 -left-5 animate-pulse text-4xl">
            🌹
          </span>
        </div>

        <p className="text-sm tracking-[0.3em] text-pink-200/70">
          TO MY FAVORITE PERSON
        </p>

        <h1 className="mt-5 font-script text-6xl leading-tight text-transparent bg-gradient-to-r from-pink-200 via-rose-100 to-amber-200 bg-clip-text sm:text-8xl">
          {config.title}
        </h1>

        <h2 className="mt-3 font-script text-5xl text-pink-300 sm:text-7xl">
          {config.name} 💕
        </h2>

        <p className="mt-6 max-w-md text-base leading-8 text-pink-100/70">
          Every moment with you is special.
          Today is all about celebrating you,
          my beautiful person. ❤️
        </p>

        <div className="mt-12 animate-bounce text-2xl text-pink-300">
          ↓
        </div>
        <p className="mt-2 text-xs uppercase tracking-[0.3em] text-pink-200/50">
          Scroll to discover
        </p>
      </section>

      {/* PHOTO GALLERY */}
      <section className="relative z-10 mx-auto max-w-5xl px-5 py-24">

        <div className="mb-12 text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-pink-300">
            Beautiful Memories
          </p>

          <h2 className="mt-4 font-script text-5xl text-pink-100 sm:text-6xl">
            My Favorite Moments
          </h2>

          <p className="mt-4 text-sm text-pink-100/50">
            Three pictures, countless feelings. 💗
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">

          {config.photos.map((photo, index) => (
            <div
              key={photo}
              className={`group relative ${
                index === 1
                  ? "translate-y-8 sm:translate-y-10"
                  : ""
              }`}
            >
              <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-br from-pink-400/50 to-purple-500/30 opacity-50 blur-md transition duration-500 group-hover:opacity-100" />

              <div className="relative overflow-hidden rounded-[1.7rem] border border-pink-200/20 bg-white/5 p-2 shadow-2xl backdrop-blur-xl transition duration-500 group-hover:-translate-y-2">

                <div className="relative aspect-[3/4] overflow-hidden rounded-[1.3rem]">
                  <Image
                    src={photo}
                    alt={`${config.name} memory ${index + 1}`}
                    fill
                    sizes="(max-width: 640px) 45vw, 300px"
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                </div>

                <p className="py-3 text-center font-script text-xl text-pink-200">
                  {["Beautiful Soul ♡", "My Happiness ♡", "Forever Special ♡"][index]}
                </p>
              </div>
            </div>
          ))}

        </div>
      </section>

      {/* LOVE MESSAGE */}
      <section className="relative z-10 mx-auto max-w-2xl px-5 py-28">

        <div className="relative overflow-hidden rounded-[2.5rem] border border-pink-300/20 bg-gradient-to-br from-white/[0.10] to-white/[0.02] p-7 shadow-[0_0_80px_rgba(244,63,94,0.08)] backdrop-blur-2xl sm:p-12">

          <div className="absolute -right-10 -top-10 text-9xl opacity-[0.06]">
            ❤️
          </div>

          <div className="relative">
            <div className="mb-8 text-center text-4xl">
              💌
            </div>

            <h2 className="mb-8 text-center font-script text-5xl text-pink-200">
              A Letter For You
            </h2>

            <Typewriter lines={config.message} speed={55} />

            <div className="mt-10 border-t border-pink-200/10 pt-6 text-right">
              <p className="font-script text-4xl text-amber-200">
                With Love,
              </p>
              <p className="mt-2 font-script text-3xl text-pink-300">
                {config.from} ❤️
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL SECTION */}
      <section className="relative z-10 px-5 py-24 text-center">

        <div className="animate-pulse text-7xl">
          💗
        </div>

        <h2 className="mt-7 font-script text-5xl text-transparent bg-gradient-to-r from-pink-200 to-amber-200 bg-clip-text sm:text-7xl">
          Forever & Always
        </h2>

        <p className="mt-6 text-lg text-pink-100/70">
          Happy Birthday, {config.name}!
        </p>

        <p className="mt-3 font-script text-3xl text-pink-300">
          You will always be special to me. 🌹
        </p>

        <div className="mt-12 flex justify-center gap-4 text-2xl">
          <span>💕</span>
          <span>🌸</span>
          <span>💖</span>
          <span>🌹</span>
          <span>💕</span>
        </div>

        <p className="mt-16 text-xs tracking-widest text-pink-100/30">
          MADE WITH LOVE · {config.from} © 2026
        </p>

      </section>

      {/* MUSIC PLAYER */}
      <MusicPlayer />

    </main>
  );
}
