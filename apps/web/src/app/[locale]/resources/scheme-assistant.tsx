"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Button } from "../../../components/ui/button";
import { Textarea } from "../../../components/ui/textarea";
import { knowledgeMutation } from "../knowledge/view";
import type { Locale } from "../knowledge/content";
import VoiceInput from "./voice-input";

export const assistantFields = ["state", "sector", "business_stage", "registration_status", "funding_need", "age", "investment", "turnover", "annual_family_income"] as const;
export type SuggestedFields = Partial<Record<(typeof assistantFields)[number], string | number | null>>;
const copy = {
  en: { title: "Describe your business", intro: "Type or speak about your business, location and the support you need. AI can suggest answers for you to review.", signIn: "AI suggestions require sign-in and administrator setup.", account: "Sign in", label: "Business description", placeholder: "For example: I run a tailoring business in Tamil Nadu and need a loan for equipment.", consent: "I agree to send this description to OpenAI for AI-assisted suggestions.", privacy: "Do not include names, contact details or documents. The description is sent only when you choose ‘Suggest answers’. Voice may be processed by your browser’s speech provider.", suggest: "Suggest answers", working: "Preparing suggestions…", unavailable: "AI suggestions are unavailable. Sign in and try again, or enter your answers below.", limited: "Too many requests. Please wait and try again.", review: "Review suggested answers", reviewHint: "AI can make mistakes. Applying suggestions replaces the corresponding answers below; you can edit them before searching.", none: "No answers could be identified. Add more detail or enter them below.", apply: "Apply suggestions", applied: "Suggestions added. Review and edit your answers before searching.", state: "State", sector: "Business sector", business_stage: "Business stage", registration_status: "Registration status", funding_need: "Type of support needed", age: "Age", investment: "Business investment (₹)", turnover: "Annual turnover (₹)", annual_family_income: "Annual family income (₹)" },
  ta: { title: "உங்கள் தொழிலைப் பற்றி விவரிக்கவும்", intro: "உங்கள் தொழில், இடம் மற்றும் தேவையான ஆதரவைத் தட்டச்சு செய்யவும் அல்லது பேசவும். AI பரிந்துரைக்கும் பதில்களை நீங்கள் சரிபார்க்கலாம்.", signIn: "AI பரிந்துரைகளுக்கு உள்நுழைவும் நிர்வாகியின் அமைப்பும் தேவை.", account: "உள்நுழைக", label: "தொழில் விவரம்", placeholder: "எடுத்துக்காட்டு: நான் தமிழ்நாட்டில் தையல் தொழில் செய்கிறேன்; கருவிகளுக்கு கடன் தேவை.", consent: "AI பரிந்துரைகளுக்காக இந்த விவரத்தை OpenAI-க்கு அனுப்ப ஒப்புக்கொள்கிறேன்.", privacy: "பெயர், தொடர்பு விவரம் அல்லது ஆவணங்களைச் சேர்க்க வேண்டாம். ‘பதில்களைப் பரிந்துரை செய்’ என்பதைத் தேர்ந்தெடுத்தால் மட்டுமே விவரம் அனுப்பப்படும். குரலை உலாவியின் பேச்சுச் சேவை செயலாக்கலாம்.", suggest: "பதில்களைப் பரிந்துரை செய்", working: "பரிந்துரைகள் தயாராகின்றன…", unavailable: "AI பரிந்துரைகள் கிடைக்கவில்லை. உள்நுழைந்து மீண்டும் முயற்சிக்கவும் அல்லது கீழே பதில்களை உள்ளிடவும்.", limited: "அதிக கோரிக்கைகள். சிறிது நேரம் கழித்து முயற்சிக்கவும்.", review: "பரிந்துரைக்கப்பட்ட பதில்களைச் சரிபார்க்கவும்", reviewHint: "AI தவறு செய்யலாம். பரிந்துரைகளைப் பயன்படுத்தினால் கீழே உள்ள தொடர்புடைய பதில்கள் மாற்றப்படும்; தேடும் முன் திருத்தலாம்.", none: "பதில்களைக் கண்டறிய முடியவில்லை. கூடுதல் விவரம் சேர்க்கவும் அல்லது கீழே உள்ளிடவும்.", apply: "பரிந்துரைகளைப் பயன்படுத்து", applied: "பரிந்துரைகள் சேர்க்கப்பட்டன. தேடும் முன் பதில்களைச் சரிபார்த்து திருத்தவும்.", state: "மாநிலம்", sector: "தொழில் துறை", business_stage: "தொழில் நிலை", registration_status: "பதிவு நிலை", funding_need: "தேவையான ஆதரவு வகை", age: "வயது", investment: "தொழில் முதலீடு (₹)", turnover: "ஆண்டு விற்றுமுதல் (₹)", annual_family_income: "ஆண்டு குடும்ப வருமானம் (₹)" },
} as const;

export default function SchemeAssistant({ locale, onApply, disabled = false }: { locale: Locale; onApply: (fields: SuggestedFields) => void; disabled?: boolean }) {
  const t = copy[locale];
  const [description, setDescription] = useState("");
  const [consent, setConsent] = useState(false);
  const [suggestions, setSuggestions] = useState<SuggestedFields | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const generation = useRef(0);
  function changeDescription(value: string) { generation.current++; setDescription(value.slice(0, 2000)); setSuggestions(null); setMessage(""); setBusy(false); }
  async function suggest() {
    if (!consent || !description.trim() || busy) return;
    const request = ++generation.current; setBusy(true); setSuggestions(null); setMessage("");
    try {
      const response = await knowledgeMutation("/api/scheme-assistant", { description: description.trim(), locale, consent: true });
      if (!response.ok) { if (generation.current === request) setMessage(response.status === 429 ? t.limited : t.unavailable); return; }
      const body = await response.json() as { fields: SuggestedFields };
      if (generation.current === request) setSuggestions(body.fields);
    } catch { if (generation.current === request) setMessage(t.unavailable); }
    finally { if (generation.current === request) setBusy(false); }
  }
  const available = suggestions && assistantFields.filter((field) => suggestions[field] !== null && suggestions[field] !== undefined && suggestions[field] !== "");
  return <section aria-labelledby="scheme-assistant-title" className="flex flex-col gap-3">
    <h3 id="scheme-assistant-title">{t.title}</h3><p>{t.intro}</p><p>{t.signIn} <Link href={`/${locale}/account`}>{t.account}</Link></p>
    <label htmlFor="scheme-description">{t.label}</label>
    <Textarea id="scheme-description" value={description} maxLength={2000} disabled={disabled} placeholder={t.placeholder} onChange={(event) => changeDescription(event.target.value)} />
    <VoiceInput locale={locale} disabled={disabled} onTranscript={(text) => { generation.current++; setDescription((old) => [old.trim(), text].filter(Boolean).join(" ").slice(0, 2000)); setSuggestions(null); setMessage(""); setBusy(false); }} />
    <p>{t.privacy}</p>
    <label><input type="checkbox" checked={consent} disabled={disabled} onChange={(event) => { setConsent(event.target.checked); if (!event.target.checked) { generation.current++; setBusy(false); setSuggestions(null); } }} /> {t.consent}</label>
    <div><Button type="button" disabled={disabled || busy || !consent || !description.trim()} onClick={() => void suggest()}>{busy ? t.working : t.suggest}</Button></div>
    <p role="status" aria-live="polite">{message}</p>
    {suggestions && <section aria-labelledby="scheme-suggestions-title"><h4 id="scheme-suggestions-title">{t.review}</h4><p>{t.reviewHint}</p>
      {available && available.length > 0 ? <><dl>{available.map((field) => <div key={field}><dt>{t[field]}</dt><dd>{suggestions[field]}</dd></div>)}</dl>
        <Button type="button" disabled={disabled} onClick={() => { onApply(suggestions); setSuggestions(null); setMessage(t.applied); }}>{t.apply}</Button></> : <p>{t.none}</p>}
    </section>}
  </section>;
}
