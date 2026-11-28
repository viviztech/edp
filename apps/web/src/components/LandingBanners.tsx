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
          height={672}
          sizes="(max-width: 900px) 90vw, (max-width: 1458px) 50vw, 735px"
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
