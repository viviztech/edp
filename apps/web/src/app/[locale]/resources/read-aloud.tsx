"use client";

import { useEffect, useRef, useState } from "react";
import { Square, Volume2 } from "lucide-react";
import { Button } from "../../../components/ui/button";
import type { Locale } from "../knowledge/content";

const copy = {
  en: {
    start: "Read aloud", stop: "Stop reading", speaking: "Reading aloud…",
    disclosure: "Uses your browser's voice to read this text aloud.",
    unavailable: "Read aloud is unavailable in this browser.",
    error: "Could not read this text aloud. Please try again.",
  },
  ta: {
    start: "உரையைப் படித்துக் காட்டு", stop: "படிப்பதை நிறுத்து", speaking: "உரை படிக்கப்படுகிறது…",
    disclosure: "இந்த உரையைப் படிக்க உங்கள் உலாவியின் குரல் பயன்படுத்தப்படுகிறது.",
    unavailable: "இந்த உலாவியில் உரையைப் படிக்கும் வசதி கிடைக்கவில்லை.",
    error: "இந்த உரையைப் படிக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
  },
} as const;

let stopCurrent: (() => void) | null = null;

export default function ReadAloud({ locale, text }: { locale: Locale; text: string }) {
  const t = copy[locale];
  const active = useRef<SpeechSynthesisUtterance | null>(null);
  const [speaking, setSpeaking] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => () => {
    const current = active.current;
    if (current) {
      current.onend = null; current.onerror = null;
      window.speechSynthesis.cancel();
      active.current = null;
      stopCurrent = null;
    }
  }, []);

  function toggle() {
    if (active.current) {
      active.current.onend = null; active.current.onerror = null;
      window.speechSynthesis.cancel();
      active.current = null;
      stopCurrent = null;
      setSpeaking(false); setMessage("");
      return;
    }
    if (!("speechSynthesis" in window) || typeof window.SpeechSynthesisUtterance !== "function") {
      setMessage(t.unavailable);
      return;
    }
    try {
      stopCurrent?.();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = locale === "ta" ? "ta-IN" : "en-IN";
      utterance.onend = () => { if (active.current === utterance) { active.current = null; stopCurrent = null; setSpeaking(false); } };
      utterance.onerror = () => { if (active.current === utterance) { active.current = null; stopCurrent = null; setSpeaking(false); setMessage(t.error); } };
      active.current = utterance;
      stopCurrent = () => {
        utterance.onend = null; utterance.onerror = null;
        window.speechSynthesis.cancel();
        active.current = null; stopCurrent = null; setSpeaking(false);
      };
      setMessage(""); setSpeaking(true);
      window.speechSynthesis.speak(utterance);
    } catch {
      active.current = null; stopCurrent = null;
      setSpeaking(false); setMessage(t.error);
    }
  }

  return <div className="flex flex-col gap-2">
    <div><Button type="button" variant="outline" onClick={toggle} disabled={!text.trim()} aria-pressed={speaking}>
      {speaking ? <Square data-icon="inline-start" /> : <Volume2 data-icon="inline-start" />}{speaking ? t.stop : t.start}
    </Button></div>
    <p>{t.disclosure}</p>
    <p role="status" aria-live="polite">{speaking ? t.speaking : message}</p>
  </div>;
}
