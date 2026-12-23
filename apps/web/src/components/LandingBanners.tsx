"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Locale } from "@/lib/messages";
import "./LandingBanners.css";

const copy = {
  en: {
    label: "Initiative highlights",
    show: "Show banner", previous: "Previous banner", next: "Next banner",
    pause: "Pause slideshow",
    play: "Play slideshow",
    banners: [
      {
        name: "Entrepreneurship workshop",
        alt: "Social Justice Entrepreneurship Hub training workshop banner featuring entrepreneurs.",
      },
      {
        name: "Entrepreneurs at work",
        alt: "Social Justice Entrepreneurship Hub training workshop banner featuring entrepreneurs at work.",
      },
    ],
  },
  ta: {
    label: "முன்னெடுப்புகளின் சிறப்பம்சங்கள்",
    show: "படத்தைக் காண்க", previous: "முந்தைய படம்", next: "அடுத்த படம்",
    pause: "படத்தொகுப்பை நிறுத்து",
    play: "படத்தொகுப்பை இயக்கு",
    banners: [
      {
        name: "தொழில்முனைவோர் பயிற்சிப் பட்டறை",
        alt: "தொழில்முனைவோர் இடம்பெற்ற சமூகநீதி தொழில்முனைவோர் மையப் பயிற்சிப் பட்டறை பதாகை.",
      },
      {
        name: "தொழிலில் தொழில்முனைவோர்",
        alt: "பல்வேறு தொழில்களில் ஈடுபடும் தொழில்முனைவோர் இடம்பெற்ற சமூகநீதி தொழில்முனைவோர் மையப் பயிற்சிப் பட்டறை பதாகை.",
      },
    ],
  },
} as const;

const images = ["/banner-1.jpeg", "/banner-2.jpeg"] as const;

function subscribeToMotionPreference(onChange: () => void) {
  if (typeof window.matchMedia !== "function") return () => {};
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  preference.addEventListener("change", onChange);
  return () => preference.removeEventListener("change", onChange);
}

function motionAllowed() {
  return typeof window.matchMedia === "function" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function LandingBanners({ locale }: { locale: Locale }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [userStarted, setUserStarted] = useState(false);
  const allowMotion = useSyncExternalStore(subscribeToMotionPreference, motionAllowed, () => false);
  const isPlaying = playing && (allowMotion || userStarted);
  const touch = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setActive(current => (current + 1) % images.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const labels = copy[locale];
  function select(index: number) {
    setActive((index + images.length) % images.length);
    setPlaying(false);
  }

  return (
    <section className="landing-banners" aria-label={labels.label}
      onKeyDown={event => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          select(active + (event.key === "ArrowRight" ? 1 : -1));
        }
      }}>
      <div className="landing-banners__image" aria-live={isPlaying ? "off" : "polite"} aria-atomic="true"
        onTouchStart={event => {
          const point = event.touches[0];
          touch.current = event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
        }}
        onTouchCancel={() => { touch.current = null; }}
        onTouchEnd={event => {
          const start = touch.current;
          touch.current = null;
          if (!start) return;
          const dx = event.changedTouches[0].clientX - start.x;
          const dy = event.changedTouches[0].clientY - start.y;
          if (Math.abs(dx) > Math.max(40, Math.abs(dy))) select(active + (dx < 0 ? 1 : -1));
        }}>
        <div className="landing-banners__track" style={{ transform: `translateX(-${active * 100}%)` }}>
          {images.map((src, index) => <Image key={src} src={src} width={1600} height={672}
            alt={labels.banners[index].alt} aria-hidden={index !== active} draggable={false}
            sizes="100vw" preload={index === 0} loading={index === 1 ? "eager" : undefined} />)}
        </div>
      </div>
      <div className="landing-banners__controls" role="group" aria-label={labels.label}>
        <button type="button" aria-label={labels.previous} onClick={() => select(active - 1)}><ChevronLeft aria-hidden /></button>
        {labels.banners.map((item, index) => (
          <button key={images[index]} type="button" aria-label={`${labels.show}: ${item.name}`}
            aria-pressed={active === index} onClick={() => select(index)}><span /></button>
        ))}
        <button type="button" aria-label={labels.next} onClick={() => select(active + 1)}><ChevronRight aria-hidden /></button>
        <button type="button" aria-label={isPlaying ? labels.pause : labels.play}
          onClick={() => { setPlaying(!isPlaying); setUserStarted(true); }}>
          {isPlaying ? <Pause size={17} aria-hidden /> : <Play size={17} aria-hidden />}
        </button>
      </div>
    </section>
  );
}
