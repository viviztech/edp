"use client";

import Image from "next/image";
import { useState } from "react";
import type { Locale } from "@/lib/messages";
import "./LandingBanners.css";

const copy = {
  en: {
    label: "Initiative highlights",
    show: "Show banner",
    banners: [
      {
        name: "Entrepreneurs Hub",
        alt: "Social Justice Entrepreneurs Hub launch banner with entrepreneurs and a city backdrop.",
      },
      {
        name: "Social justice initiatives",
        alt: "Tamil banner announcing the 2026 launch of social justice initiatives, with illustrations of people and programme activities.",
      },
    ],
  },
  ta: {
    label: "முன்னெடுப்புகளின் சிறப்பம்சங்கள்",
    show: "படத்தைக் காண்க",
    banners: [
      {
        name: "தொழில்முனைவோர் மையம்",
        alt: "தொழில்முனைவோர் மற்றும் நகரப் பின்னணியுடன் சமூக நீதி தொழில்முனைவோர் மையத் தொடக்க விழா பதாகை.",
      },
      {
        name: "சமூகநீதி முன்னெடுப்புகள்",
        alt: "மக்கள் மற்றும் திட்டச் செயல்பாடுகளின் ஓவியங்களுடன் 2026 சமூகநீதி முன்னெடுப்புகளின் தொடக்க விழா பதாகை.",
      },
    ],
  },
} as const;

const images = ["/csje-2.jpeg", "/csje-1.jpeg"] as const;

export function LandingBanners({ locale }: { locale: Locale }) {
  const [active, setActive] = useState(0);
  const labels = copy[locale];
  const banner = labels.banners[active];

  return (
    <section className="landing-banners" aria-label={labels.label}>
      <div className="landing-banners__image" aria-live="polite" aria-atomic="true">
        <Image
          src={images[active]}
          alt={banner.alt}
          width={1600}
          height={893}
          sizes="(max-width: 1200px) 100vw, 1200px"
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
            onClick={() => setActive(index)}
          >
            <span aria-hidden="true" className="landing-banners__number">0{index + 1}</span>
            {item.name}
          </button>
        ))}
      </div>
    </section>
  );
}
