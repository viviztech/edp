"use client";

import { useEffect, useRef, useState } from "react";
import { Mic, Square } from "lucide-react";
import { Button } from "../../../components/ui/button";
import type { Locale } from "../knowledge/content";

type SpeechResult = { isFinal: boolean; 0: { transcript: string } };
type SpeechEvent = { resultIndex: number; results: ArrayLike<SpeechResult> };
type SpeechError = { error: string };
type Recognition = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechEvent) => void) | null;
  onerror: ((event: SpeechError) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
};
type SpeechWindow = Window & { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition };

const copy = {
  en: {
    start: "Speak instead", stop: "Stop listening", listening: "Listening… Speak about your business.",
    privacy: "Voice input uses your browser's speech service, which may process audio externally. Review and edit the text before continuing.",
    unavailable: "Voice input is unavailable in this browser. Please type instead.",
    denied: "Microphone permission was denied. Allow microphone access or type instead.",
    error: "Voice input could not be completed. Please try again or type instead.",
  },
  ta: {
    start: "பேசிப் பதிவு செய்க", stop: "கேட்பதை நிறுத்து", listening: "கேட்கிறது… உங்கள் தொழிலைப் பற்றிப் பேசுங்கள்.",
    privacy: "குரல் உள்ளீடு உங்கள் உலாவியின் பேச்சு சேவையைப் பயன்படுத்துகிறது; ஒலி வெளிப்புறத்தில் செயலாக்கப்படலாம். தொடரும் முன் உரையைச் சரிபார்த்து திருத்தவும்.",
    unavailable: "இந்த உலாவியில் குரல் உள்ளீடு கிடைக்கவில்லை. தட்டச்சு செய்யவும்.",
    denied: "ஒலிவாங்கி அனுமதி மறுக்கப்பட்டது. அனுமதி வழங்கவும் அல்லது தட்டச்சு செய்யவும்.",
    error: "குரல் உள்ளீட்டை முடிக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும் அல்லது தட்டச்சு செய்யவும்.",
  },
} as const;

/** Requests microphone access only after the user starts voice input. */
export default function VoiceInput({ locale, onTranscript, disabled = false }: {
  locale: Locale; onTranscript: (transcript: string) => void; disabled?: boolean;
}) {
  const t = copy[locale];
  const recognition = useRef<Recognition | null>(null);
  const [listening, setListening] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => () => {
    const current = recognition.current;
    if (current) {
      current.onresult = null; current.onerror = null; current.onend = null;
      current.abort();
      recognition.current = null;
    }
  }, []);

  function toggle() {
    if (recognition.current) {
      recognition.current.stop();
      return;
    }
    const browser = window as SpeechWindow;
    const SpeechRecognition = browser.SpeechRecognition ?? browser.webkitSpeechRecognition;
    if (!SpeechRecognition) { setMessage(t.unavailable); return; }
    const current = new SpeechRecognition();
    current.lang = locale === "ta" ? "ta-IN" : "en-IN";
    current.continuous = false;
    current.interimResults = false;
    current.onresult = (event) => {
      const text = Array.from(event.results).slice(event.resultIndex).filter((result) => result.isFinal)
        .map((result) => result[0].transcript.trim()).filter(Boolean).join(" ");
      if (text) onTranscript(text);
    };
    current.onerror = (event) => { setMessage(event.error === "not-allowed" || event.error === "service-not-allowed" ? t.denied : t.error); };
    current.onend = () => { if (recognition.current === current) recognition.current = null; setListening(false); };
    recognition.current = current;
    try { current.start(); setListening(true); setMessage(""); }
    catch { recognition.current = null; setListening(false); setMessage(t.error); }
  }

  return <div className="flex flex-col gap-2">
    <div><Button type="button" variant="outline" onClick={toggle} disabled={disabled && !listening} aria-pressed={listening}>
      {listening ? <Square data-icon="inline-start" /> : <Mic data-icon="inline-start" />}{listening ? t.stop : t.start}
    </Button></div>
    <p>{t.privacy}</p>
    <p role="status" aria-live="polite">{listening ? t.listening : message}</p>
  </div>;
}
