"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);

    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
    };
  }, []);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      audio.play().catch((err) => {
        console.error("Audio playback error:", err);
      });
    } else {
      audio.pause();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full bg-white/90 px-4 py-2 shadow-lg backdrop-blur-md border border-stone-200">
      <audio
        id="bg-audio"
        ref={audioRef}
        src="/music.mp3?v=thawn_cherry_v3"
        loop
        preload="auto"
        playsInline
      />

      <span className="text-xs font-medium text-stone-700">
        {isPlaying ? "Playing our song" : "Tap to play our song"}
      </span>

      <button
        type="button"
        onClick={toggleMusic}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D4AF37] text-white shadow-md transition hover:scale-105 active:scale-95"
        aria-label="Toggle music"
      >
        {isPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
      </button>
    </div>
  );
}