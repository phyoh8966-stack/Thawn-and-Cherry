"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { Heart, MailOpen } from "lucide-react";
import confetti from "canvas-confetti";
import CountdownTimer from "@/components/CountdownTimer";

const weddingDate = "2027-01-01T09:00:00+06:30"; // 2027-01-01 9:00 AM (Myanmar Time)

interface HeroProps {
  onOpenInvitation?: () => void;
  isOpen?: boolean;
}

export default function Hero({ onOpenInvitation, isOpen }: HeroProps) {
  const petals = useMemo(
    () =>
      Array.from({ length: 16 }, (_, index) => ({
        left: `${(index * 37 + 8) % 100}%`,
        delay: `${(index % 8) * -1.7}s`,
        duration: `${12 + (index % 5) * 2}s`,
      })),
    []
  );

  function celebrate() {
    confetti({
      particleCount: 90,
      spread: 65,
      origin: { y: 0.75 },
      colors: ["#D4AF37", "#F5EFEB", "#E6B9B2", "#FFFFFF"],
    });

    const audio = document.getElementById("bg-audio") as HTMLAudioElement | null;
    if (audio) {
      audio.play().catch((err) => console.log("Play error:", err));
    }

    if (onOpenInvitation) {
      onOpenInvitation();
    }

    document.getElementById("main-content")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#292524] text-center text-white">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-70 sm:opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(30,25,22,0.45) 0%, rgba(30,25,22,0.08) 38%, rgba(30,25,22,0.12) 55%, rgba(22,18,16,0.88) 80%, rgba(20,16,14,0.96) 100%), url('/hero-bg.jpg')",
        }}
      />
      {petals.map((petal, index) => (
        <span
          key={index}
          aria-hidden="true"
          className="petal"
          style={{
            left: petal.left,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
          }}
        />
      ))}

      {/* ဖုန်းတွင် အပေါ်ပိုင်း (နာမည်) နှင့် အောက်ပိုင်း (စာသား/Countdown) ကြား မျက်နှာနေရာ ချန်ထားရန် justify-between သုံးထားသည် */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-between px-5 pb-5 pt-12 sm:justify-center sm:pb-12 sm:pt-16">
        {/* ၁။ အပေါ်ပိုင်း အုပ်စု (မောင်နှံ ခေါင်းအပေါ် တိုင်လုံးနေရာ) */}
        <div className="flex flex-col items-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="section-kicker text-[#E8D8B6]"
          >
            Together with our families
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15 }}
            className="font-display mt-3 text-[2.5rem] font-light leading-[0.95] tracking-[-0.03em] sm:mt-7 sm:text-7xl md:text-8xl"
          >
            Thawn{" "}
            <span className="block py-1 text-[1.6rem] italic text-[#D4AF37] sm:py-2 sm:text-3xl">
              &amp;
            </span>{" "}
            Cherry
          </motion.h1>
        </div>

        {/* ၂။ အောက်ပိုင်း အုပ်စု (မျက်နှာအောက် ဝတ်စုံနေရာ) */}
        <div className="mt-44 flex flex-col items-center sm:mt-7">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="max-w-xs text-[10px] leading-4 tracking-[0.14em] text-white/85 sm:text-sm sm:leading-6"
          >
            REQUEST THE PLEASURE OF YOUR COMPANY
            <br />
            AS WE BEGIN OUR FOREVER
          </motion.p>

          <div className="my-3.5 flex items-center justify-center gap-3 sm:my-8">
            <span className="h-[1px] w-10 bg-amber-400/60" />
            <Heart className="h-3.5 w-3.5 fill-amber-400 text-amber-400 sm:h-4 sm:w-4" />
            <span className="h-[1px] w-10 bg-amber-400/60" />
          </div>

          <p className="mb-2.5 text-[10px] uppercase tracking-[0.22em] text-white/80 sm:mb-5">
            friday · 1 january · 2027 · 9:00 AM - 12:00 PM
          </p>

          <CountdownTimer date={weddingDate} />

          {!isOpen && (
            <button
              onClick={celebrate}
              className="group relative mt-5 inline-flex items-center gap-2.5 rounded-full border border-white/80 bg-stone-900/65 px-7 py-3 text-[11px] font-medium uppercase tracking-[0.22em] text-amber-100 ring-4 ring-white/15 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-stone-900/80 hover:ring-amber-300/30 active:scale-95 sm:mt-10 sm:px-8 sm:py-3.5"
            >
              <MailOpen className="h-4 w-4 text-amber-200 transition-transform duration-300 group-hover:scale-110" />
              <span>Open Invitation</span>
            </button>
          )}
        </div>
      </div>

      <span className="relative z-10 pb-4 text-[9px] tracking-[0.25em] text-white/45 sm:pb-5">
        SCROLL TO EXPLORE
      </span>
    </section>
  );
}