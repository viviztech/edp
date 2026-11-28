"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";
import type { Locale } from "@/lib/messages";
import "./LandingBanners.css";

const copy = {
  en: {
    label: "Initiative highlights",
    show: "Show banner",
    pause: "Pause slideshow",
    play: "Play slideshow",
    banners: [
      {
        name: "Entrepreneurship workshop",
        alt: "Social Justice Entrepreneurs Hub training workshop banner featuring entrepreneurs. The banner states an application deadline of 31 December 2026.",
      },
      {
        name: "Entrepreneurs at work",
        alt: "Social Justice Entrepreneurs Hub training workshop banner featuring entrepreneurs at work. The banner states an application deadline of 31 December 2026.",
      },
    ],
  },
  ta: {
    label: "முன்னெடுப்புகளின் சிறப்பம்சங்கள்",
    show: "படத்தைக் காண்க",
    pause: "படத்தொகுப்பை நிறுத்து",
    play: "படத்தொகுப்பை இயக்கு",
    banners: [
      {
        name: "தொழில்முனைவோர் பயிற்சிப் பட்டறை",
        alt: "தொழில்முனைவோர் இடம்பெற்ற சமூகநீதி தொழில்முனைவோர் மையப் பயிற்சிப் பட்டறை பதாகை. விண்ணப்பிக்கக் கடைசி நாள் 31.12.2026 எனக் குறிப்பிடப்பட்டுள்ளது.",
      },
      {
        name: "தொழிலில் தொழில்முனைவோர்",
        alt: "பல்வேறு தொழில்களில் ஈடுபடும் தொழில்முனைவோர் இடம்பெற்ற சமூகநீதி தொழில்முனைவோர் மையப் பயிற்சிப் பட்டறை பதாகை. விண்ணப்பிக்கக் கடைசி நாள் 31.12.2026 எனக் குறிப்பிடப்பட்டுள்ளது.",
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
  const [interacting, setInteracting] = useState(false);

  useEffect(() => {
    if (!isPlaying || interacting) return;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % images.length), 6000);
    return () => window.clearInterval(timer);
  }, [isPlaying, interacting]);
  const labels = copy[locale];
  const banner = labels.banners[active];

  return (
    <section
      className="landing-banners"
      aria-label={labels.label}
      onMouseEnter={() => setInteracting(true)}
      onMouseLeave={() => setInteracting(false)}
      onFocus={() => setInteracting(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false);
      }}
    >
      <div className="landing-banners__image" aria-live={isPlaying ? "off" : "polite"} aria-atomic="true">
        <Image
          src={images[active]}
          alt={banner.alt}
          width={1600}
          height={672}
          sizes="100vw"
          preload={active === 0}
        />
      </div>
      <div className="landing-banners__controls" role="group" aria-label={labels.label}>
        {labels.banners.map((item, index) => (
          <button
            key={images[index]}
            type="button"
            aria-label={`${labels.show}: ${item.name}`}
            aria-pressed={active === index}
            onClick={() => { setActive(index); setPlaying(false); }}
          >
            <span aria-hidden="true" className="landing-banners__number">0{index + 1}</span>
            {item.name}
          </button>
        ))}
        <button type="button" onClick={() => { setPlaying(!isPlaying); setUserStarted(true); }}>
          {isPlaying ? labels.pause : labels.play}
        </button>
      </div>
    </section>
  );
}
