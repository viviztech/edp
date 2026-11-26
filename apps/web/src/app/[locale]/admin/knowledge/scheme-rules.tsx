"use client";

import { useState } from "react";
import type { Locale } from "../../knowledge/content";

export type SchemeRules = {
  government_level: "central" | "state";
  states?: string[]; sectors?: string[]; business_stages?: string[];
  registration_statuses?: string[]; funding_needs?: string[];
  min_age?: number | null; max_age?: number | null;
  min_investment?: number | string | null; max_investment?: number | string | null;
  min_turnover?: number | string | null; max_turnover?: number | string | null;
  min_annual_family_income?: number | string | null; max_annual_family_income?: number | string | null;
  criteria_complete: boolean;
};

const labels = {
  en: { enabled: "Enable scheme finder rules", heading: "Scheme matching rules", hint: "Enter only criteria verified against the official source. Leave unspecified rules empty. Incomplete or unsupported criteria require manual review.", level: "Government level", central: "Central", state: "State / UT", states: "Applicable states / UTs (comma separated)", sectors: "Sectors (comma separated)", business_stages: "Business stages (comma separated)", registration_statuses: "Registration statuses (comma separated)", funding_needs: "Funding needs (comma separated)", min_age: "Minimum age", max_age: "Maximum age", min_investment: "Minimum investment (₹)", max_investment: "Maximum investment (₹)", min_turnover: "Minimum annual turnover (₹)", max_turnover: "Maximum annual turnover (₹)", min_annual_family_income: "Minimum annual family income (₹)", max_annual_family_income: "Maximum annual family income (₹)", complete: "All eligibility criteria are represented above and verified against the official source", caution: "Only select this when every mandatory condition is represented. Otherwise results will require additional review." },
  ta: { enabled: "திட்டத் தேடலுக்கான விதிகளை இயக்கு", heading: "திட்டப் பொருத்த விதிகள்", hint: "அதிகாரப்பூர்வ ஆதாரத்தில் சரிபார்த்த விதிகளை மட்டும் உள்ளிடுங்கள். குறிப்பிடப்படாதவற்றை காலியாக விடுங்கள். முழுமையற்ற அல்லது சேர்க்க முடியாத விதிகளுக்கு கைமுறை ஆய்வு தேவை.", level: "அரசு நிலை", central: "மத்திய அரசு", state: "மாநிலம் / ஒன்றியப் பகுதி", states: "பொருந்தும் மாநிலங்கள் / ஒன்றியப் பகுதிகள் (காற்புள்ளியால் பிரிக்கவும்)", sectors: "துறைகள் (காற்புள்ளியால் பிரிக்கவும்)", business_stages: "தொழில் நிலைகள் (காற்புள்ளியால் பிரிக்கவும்)", registration_statuses: "பதிவு நிலைகள் (காற்புள்ளியால் பிரிக்கவும்)", funding_needs: "நிதித் தேவைகள் (காற்புள்ளியால் பிரிக்கவும்)", min_age: "குறைந்தபட்ச வயது", max_age: "அதிகபட்ச வயது", min_investment: "குறைந்தபட்ச முதலீடு (₹)", max_investment: "அதிகபட்ச முதலீடு (₹)", min_turnover: "குறைந்தபட்ச ஆண்டு விற்றுமுதல் (₹)", max_turnover: "அதிகபட்ச ஆண்டு விற்றுமுதல் (₹)", min_annual_family_income: "குறைந்தபட்ச ஆண்டு குடும்ப வருமானம் (₹)", max_annual_family_income: "அதிகபட்ச ஆண்டு குடும்ப வருமானம் (₹)", complete: "அனைத்து தகுதி விதிகளும் மேலே சேர்க்கப்பட்டு அதிகாரப்பூர்வ ஆதாரத்தில் சரிபார்க்கப்பட்டுள்ளன", caution: "ஒவ்வொரு கட்டாய நிபந்தனையும் சேர்க்கப்பட்டால் மட்டுமே இதைத் தேர்ந்தெடுக்கவும். இல்லையெனில் கூடுதல் ஆய்வு தேவைப்படும்." },
} as const;

const listKeys = ["states", "sectors", "business_stages", "registration_statuses", "funding_needs"] as const;
const numberKeys = ["min_age", "max_age", "min_investment", "max_investment", "min_turnover", "max_turnover", "min_annual_family_income", "max_annual_family_income"] as const;

export function SchemeRulesEditor({ value, onChange, locale }: { value: SchemeRules | null; onChange: (rules: SchemeRules | null) => void; locale: Locale }) {
  const t = labels[locale];
  const [lists, setLists] = useState(() => Object.fromEntries(listKeys.map((key) => [key, (value?.[key] ?? []).join(", ")])) as Record<(typeof listKeys)[number], string>);
  return <fieldset><legend>{t.heading}</legend><p>{t.hint}</p>
    <label><input type="checkbox" checked={value !== null} onChange={(event) => { setLists(Object.fromEntries(listKeys.map((key) => [key, ""])) as Record<(typeof listKeys)[number], string>); onChange(event.target.checked ? { government_level: "central", criteria_complete: false } : null); }} /> {t.enabled}</label>
    {value && <div className="program-grid">
      <label>{t.level}<select value={value.government_level} onChange={(event) => onChange({ ...value, government_level: event.target.value as SchemeRules["government_level"] })}><option value="central">{t.central}</option><option value="state">{t.state}</option></select></label>
      {listKeys.map((key) => <label key={key}>{t[key]}<input value={lists[key]} required={key === "states" && value.government_level === "state"} maxLength={4840} onChange={(event) => { const input = event.target.value; setLists((old) => ({ ...old, [key]: input })); onChange({ ...value, [key]: input.split(",").map((part) => part.trim()).filter(Boolean) }); }} /></label>)}
      {numberKeys.map((key) => <label key={key}>{t[key]}<input type="number" min="0" max={key.endsWith("age") ? 120 : undefined} step={key.endsWith("age") ? 1 : "0.01"} value={value[key] ?? ""} onChange={(event) => onChange({ ...value, [key]: event.target.value === "" ? null : key.endsWith("age") ? Number(event.target.value) : event.target.value })} /></label>)}
      <label><input type="checkbox" checked={value.criteria_complete ?? false} onChange={(event) => onChange({ ...value, criteria_complete: event.target.checked })} /> {t.complete}</label><p>{t.caution}</p>
    </div>}
  </fieldset>;
}
