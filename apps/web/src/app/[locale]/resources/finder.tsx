"use client";

import { useRef, useState } from "react";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { ResourceCard, type Locale, type Resource } from "../knowledge/content";
import { knowledgeMutation } from "../knowledge/view";
import SchemeAssistant, { assistantFields, type SuggestedFields } from "./scheme-assistant";
import ReadAloud from "./read-aloud";

type Status = "potential_match" | "more_information_needed" | "not_matched";
type Match = { item: Resource & { scheme_rules?: { government_level: "central" | "state" } | null }; status: Status;
  reasons: { field: string; outcome: "matched" | "unknown" | "not_matched"; expected: string }[] };
const copy = {
  en: { title: "Find schemes for your business", intro: "Tell us about your business to explore published schemes with reviewed matching criteria. All answers are optional.",
    state: "State", sector: "Business sector", business_stage: "Business stage", registration_status: "Registration status", funding_need: "Type of support needed",
    age: "Age", investment: "Business investment (₹)", turnover: "Annual turnover (₹)", annual_family_income: "Annual family income (₹)", hint: "Use the scheme's English terms, for example Tamil Nadu or manufacturing.",
    submit: "Find schemes", loading: "Finding schemes…", error: "Could not find schemes right now. Please try again.", results: "Scheme results", empty: "No schemes with reviewed matching criteria are available yet.",
    potential_match: "Potential match", more_information_needed: "More information needed", not_matched: "Not currently matched", central: "Central government", stateLevel: "State government",
    matched: "Matches", unknown: "More information needed", noMatch: "Does not match", expected: "Scheme criterion", other: "Other eligibility criteria",
    notice: "Results are guidance based on the information available, not an eligibility decision. Check the official source before applying.",
    truncated: "Only the first 500 schemes were checked. Results may be incomplete.", clear: "Clear answers", loadingButton: "Finding…" },
  ta: { title: "உங்கள் தொழிலுக்கான திட்டங்களைக் கண்டறியுங்கள்", intro: "சரிபார்க்கப்பட்ட பொருத்த விதிகளுடன் வெளியிடப்பட்ட திட்டங்களைக் காண தொழில் விவரங்களைத் தெரிவிக்கவும். அனைத்து பதில்களும் விருப்பமானவை.",
    state: "மாநிலம்", sector: "தொழில் துறை", business_stage: "தொழில் நிலை", registration_status: "பதிவு நிலை", funding_need: "தேவையான ஆதரவு வகை",
    age: "வயது", investment: "தொழில் முதலீடு (₹)", turnover: "ஆண்டு விற்றுமுதல் (₹)", annual_family_income: "ஆண்டு குடும்ப வருமானம் (₹)", hint: "திட்டத்தில் பயன்படுத்தப்பட்ட ஆங்கிலச் சொற்களைப் பயன்படுத்தவும்; எடுத்துக்காட்டாக Tamil Nadu அல்லது manufacturing.",
    submit: "திட்டங்களைக் கண்டறி", loading: "திட்டங்கள் தேடப்படுகின்றன…", error: "தற்போது திட்டங்களைக் கண்டறிய முடியவில்லை. மீண்டும் முயற்சிக்கவும்.", results: "திட்ட முடிவுகள்", empty: "சரிபார்க்கப்பட்ட பொருத்த விதிகளுடன் கூடிய திட்டங்கள் இன்னும் இல்லை.",
    potential_match: "பொருந்தக்கூடிய திட்டம்", more_information_needed: "மேலும் தகவல் தேவை", not_matched: "தற்போது பொருந்தவில்லை", central: "மத்திய அரசு", stateLevel: "மாநில அரசு",
    matched: "பொருந்துகிறது", unknown: "மேலும் தகவல் தேவை", noMatch: "பொருந்தவில்லை", expected: "திட்ட விதி", other: "பிற தகுதி விதிகள்",
    notice: "கிடைக்கும் தகவலை அடிப்படையாகக் கொண்ட வழிகாட்டுதல் இது; தகுதிக்கான இறுதி முடிவு அல்ல. விண்ணப்பிக்கும் முன் அதிகாரப்பூர்வ ஆதாரத்தைப் பார்க்கவும்.",
    truncated: "முதல் 500 திட்டங்கள் மட்டுமே சரிபார்க்கப்பட்டன. முடிவுகள் முழுமையாக இல்லாமல் இருக்கலாம்.", clear: "பதில்களை அழி", loadingButton: "தேடுகிறது…" },
} as const;
const textFields = ["state", "sector", "business_stage", "registration_status", "funding_need"] as const;
const numberFields = ["age", "investment", "turnover", "annual_family_income"] as const;

export default function SchemeFinder({ locale }: { locale: Locale }) {
  const t = copy[locale]; const [results, setResults] = useState<Match[] | null>(null);
  const form = useRef<HTMLFormElement>(null);
  const [truncated, setTruncated] = useState(false);
  const [loading, setLoading] = useState(false); const [error, setError] = useState(false);
  function applySuggestions(fields: SuggestedFields) {
    for (const key of assistantFields) {
      const value = fields[key];
      const element = form.current?.elements.namedItem(key);
      if (element instanceof HTMLInputElement && value !== null && value !== undefined && value !== "") element.value = String(value);
    }
    setResults(null); setError(false);
  }
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); const data = new FormData(event.currentTarget);
    const payload: Record<string, string | number | null> = { locale };
    for (const key of textFields) payload[key] = String(data.get(key) ?? "").trim() || null;
    for (const key of numberFields) { const value = String(data.get(key) ?? "").trim(); payload[key] = value ? Number(value) : null; }
    setLoading(true); setError(false); setResults(null);
    try {
      const response = await knowledgeMutation("/api/find-schemes", payload);
      if (!response.ok) throw new Error();
      const body = await response.json() as { items: Match[]; truncated: boolean }; setResults(body.items); setTruncated(body.truncated);
    } catch { setError(true); } finally { setLoading(false); }
  }
  return <section aria-labelledby="scheme-finder-title" className="program-panel scheme-finder">
    <h2 id="scheme-finder-title">{t.title}</h2><p>{t.intro}</p><p>{t.hint}</p>
    <SchemeAssistant locale={locale} onApply={applySuggestions} disabled={loading} />
    <form ref={form} onSubmit={(event) => void submit(event)} onChange={() => { setResults(null); setError(false); }} onReset={() => { setResults(null); setError(false); }}>
      <div className="program-grid">{textFields.map((key) => <label key={key}>{t[key]}<Input name={key} maxLength={120} disabled={loading} /></label>)}
        {numberFields.map((key) => <label key={key}>{t[key]}<Input name={key} type="number" min="0" step={key === "age" ? "1" : "0.01"} max={key === "age" ? "120" : undefined} disabled={loading} /></label>)}</div>
      <div><Button type="submit" disabled={loading}>{loading ? t.loadingButton : t.submit}</Button><Button type="reset" variant="outline" disabled={loading}>{t.clear}</Button></div>
    </form>
    {(loading || error) && <p role="status">{loading ? t.loading : t.error}</p>}
    {results && <section aria-label={t.results}><h3>{t.results}</h3><p>{t.notice}</p>{truncated && <p>{t.truncated}</p>}
      {!results.length && <p>{t.empty}</p>}
      {results.map(({ item, status, reasons }) => <div key={item.id} className="scheme-result">
        <p><strong>{t[status]}</strong>{item.scheme_rules?.government_level && <> · {item.scheme_rules.government_level === "central" ? t.central : t.stateLevel}</>}</p>
        <ReadAloud locale={locale} text={[item.title, t[status], item.description, item.eligibility, item.benefits,
          ...reasons.map((reason) => `${reason.field in t ? t[reason.field as keyof typeof t] : t.other}: ${reason.outcome === "matched" ? t.matched : reason.outcome === "unknown" ? t.unknown : t.noMatch}. ${reason.expected}`), t.notice].filter(Boolean).join(". ")} />
        {!!reasons.length && <ul>{reasons.map((reason, index) => <li key={`${reason.field}-${index}`}>
          {reason.field in t ? t[reason.field as keyof typeof t] : t.other}: {reason.outcome === "matched" ? t.matched : reason.outcome === "unknown" ? t.unknown : t.noMatch}
          {reason.expected && <> · {t.expected}: {reason.expected}</>}</li>)}</ul>}
        <ResourceCard item={item} locale={locale} />
      </div>)}
    </section>}
  </section>;
}
