"use client";
import { useEffect, useRef, useState } from "react";
import { config } from "../lib/config";
/* eslint-disable @typescript-eslint/no-explicit-any */
declare global {
  interface Window { YT?: any; onYouTubeIframeAPIReady?: () => void }
}

const ytId = (v: string) => {
  const m = v.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/);
  return m ? m[1] : v.trim();
};
const fmt = (t: number) =>
  isFinite(t) && t > 0 ? `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}` : "0:00";

export default function MusicPlayer() {
  // YouTube link potta songs mattum play aagum
  const songs = config.songs.filter((s) => s.youtube.trim() !== "");
  const holder = useRef<HTMLDivElement>(null);
  const player = useRef<any>(null); // onReady aana aprom dhaan set aagum
  const nextRef = useRef<() => void>(() => {});
  const [i, setI] = useState(0);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [cur, setCur] = useState(0);
  const [dur, setDur] = useState(0);

  const next = () => setI((x) => (x + 1) % songs.length);
  const prev = () => setI((x) => (x - 1 + songs.length) % songs.length);
  nextRef.current = next;

  // YouTube IFrame API load
  useEffect(() => {
    if (songs.length === 0 || !holder.current) return;
    let cancelled = false;
    let instance: any = null;

    const create = () => {
      if (cancelled || instance || !holder.current) return;
      const el = document.createElement("div");
      holder.current.appendChild(el);
      instance = new window.YT.Player(el, {
        width: "200",
        height: "120",
        videoId: ytId(songs[0].youtube),
        playerVars: { playsinline: 1, rel: 0, controls: 0 },
        events: {
          onReady: (e: any) => {
            if (cancelled) return;
            player.current = e.target;
            setReady(true);
            e.target.playVideo();
          },
          onStateChange: (e: any) => {
            if (cancelled) return;
            if (e.data === 1) setPlaying(true);
            else if (e.data === 2) setPlaying(false);
            else if (e.data === 0) nextRef.current();
          },
        },
      });
    };

    if (window.YT?.Player) create();
    else {
      window.onYouTubeIframeAPIReady = create;
      if (!document.getElementById("yt-api")) {
        const s = document.createElement("script");
        s.id = "yt-api";
        s.src = "https://www.youtube.com/iframe_api";
        document.head.appendChild(s);
      }
    }

    return () => {
      cancelled = true;
      player.current = null;
      setReady(false);
      setPlaying(false);
      try { instance?.destroy?.(); } catch {}
      instance = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Song maarina load pannu
  useEffect(() => {
    const p = player.current;
    if (ready && p?.loadVideoById && songs[i]) p.loadVideoById(ytId(songs[i].youtube));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, ready]);

  // Progress update
  useEffect(() => {
    if (!ready) return;
    const id = setInterval(() => {
      const p = player.current;
      if (!p?.getCurrentTime) return;
      setCur(p.getCurrentTime() ?? 0);
      setDur(p.getDuration?.() ?? 0);
    }, 500);
    return () => clearInterval(id);
  }, [ready]);

  const toggle = () => {
    const p = player.current;
    if (!p?.playVideo) return; // innum ready aagala
    if (playing) p.pauseVideo();
    else p.playVideo();
  };

  const seek = (v: number) => {
    const p = player.current;
    if (!p?.seekTo) return;
    p.seekTo(v, true);
    setCur(v);
  };

  if (songs.length === 0) {
    return (
      <div className="fixed inset-x-0 bottom-0 z-30 bg-night/90 px-4 py-3 text-center text-sm text-gold">
        lib/config.ts-la songs-ku YouTube link add pannunga 🎵
      </div>
    );
  }

  const s = songs[i];
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-rose/30 bg-night/85 px-4 py-3 backdrop-blur-lg">
      <div ref={holder} className="pointer-events-none fixed -left-[9999px] top-0 h-[120px] w-[200px]" aria-hidden />
      <div className="mx-auto flex max-w-2xl items-center gap-3">
        <div
          className={`h-12 w-12 shrink-0 rounded-full border-2 border-rose bg-cover bg-center ${playing ? "animate-spinSlow" : ""}`}
          style={{ backgroundImage: `url(${config.mainPhoto})` }}
        />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-extrabold text-gold">{s.title}</p>
          <p className="truncate text-xs text-blush/60">{s.artist}</p>
          <div className="mt-1 flex items-center gap-2">
            <input
              type="range"
              min={0}
              max={dur || 0}
              step={0.5}
              value={cur}
              onChange={(e) => seek(Number(e.target.value))}
              className="h-1 w-full accent-rose"
              aria-label="Seek"
            />
            <span className="w-16 text-right text-[11px] tabular-nums text-blush/60">{fmt(cur)}/{fmt(dur)}</span>
          </div>
        </div>
        <div className="flex items-center gap-1 text-2xl">
          <button onClick={prev} aria-label="Previous song" className="p-2 hover:scale-110">⏮</button>
          <button
            onClick={toggle}
            aria-label={playing ? "Pause" : "Play"}
            disabled={!ready}
            className="rounded-full bg-rose px-3 py-1 text-white hover:scale-110 disabled:opacity-50"
          >
            {playing ? "⏸" : "▶"}
          </button>
          <button onClick={next} aria-label="Next song" className="p-2 hover:scale-110">⏭</button>
        </div>
      </div>
    </div>
  );
}