"use client";

import { useState } from "react";
import { Button } from "../../../components/ui/button";
import type { components } from "../../../lib/api-contracts";
import type { Locale } from "../knowledge/content";

type ExampleResult = components["schemas"]["SchemeExampleResult"];

const copy = {
  en: {
    label: "Officer demonstration", title: "See an example from the citizen charter",
    intro: "Try a sample entrepreneur profile to see how the finder explains a scheme. This is an illustration, separate from the live catalogue.",
    show: "Show example", loading: "Running example…", error: "The example could not be loaded. Please try again.",
    profile: "Example entrepreneur", profileText: "A 30-year-old in Tamil Nadu plans to start a tailoring business, with annual family income of ₹2,00,000 and a proposed project cost of ₹5,00,000.",
    scheme: "Entrepreneurship Development Scheme", source: "Source: Tamil Nadu Social Justice Department, Citizen Charter 2026–2027, PDF page 25 (printed page 20), TAHDCO section.", sourceLink: "Open uploaded charter, page 25",
    benefit: "The charter describes a subsidy of 35% of project cost, up to ₹3,50,000, and a 6% interest subsidy for prompt repayment. For this example, 35% of ₹5,00,000 is ₹1,75,000, subject to the scheme’s conditions and approval.",
    excerpt: "Text from the uploaded charter", explanation: "What the finder checked", state: "State", age: "Age", annual_family_income: "Annual family income", additional_eligibility: "Other eligibility conditions",
    matched: "Matches", unknown: "Needs review", not_matched: "Does not match", expected: "Criterion",
    potential_match: "Potential match", more_information_needed: "More information needed", notMatch: "Not currently matched",
    review: "The charter also lists prior trade or business experience and no previous TAHDCO subsidy. The finder cannot check these yet; community and any other conditions must also be confirmed with the responsible authority. For this demonstration, the matcher uses an income limit of ≤ ₹3,00,000. The charter says ‘income limit’, and TAHDCO sources differ at the boundary: eligibility at exactly ₹3 lakh needs official confirmation. The sample income of ₹2 lakh is below that boundary. The example is not an eligibility or funding decision, and current scheme status has not been verified.",
  },
  ta: {
    label: "அலுவலருக்கான செயல்விளக்கம்", title: "குடிமக்கள் சாசனத்தில் உள்ள எடுத்துக்காட்டு",
    intro: "திட்டப் பொருத்தம் எவ்வாறு விளக்கப்படுகிறது என்பதை மாதிரி தொழில்முனைவோர் விவரங்களுடன் பாருங்கள். இது வெளியிடப்பட்ட திட்டப் பட்டியலிலிருந்து தனியான எடுத்துக்காட்டு.",
    show: "எடுத்துக்காட்டைக் காட்டு", loading: "எடுத்துக்காட்டு தயாராகிறது…", error: "எடுத்துக்காட்டை ஏற்ற முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
    profile: "மாதிரி தொழில்முனைவோர்", profileText: "தமிழ்நாட்டில் தையல் தொழில் தொடங்கத் திட்டமிடும் 30 வயது நபர்; ஆண்டு குடும்ப வருமானம் ₹2,00,000; உத்தேச திட்டச் செலவு ₹5,00,000.",
    scheme: "தொழில்முனைவோர் மேம்பாட்டுத் திட்டம்", source: "ஆதாரம்: தமிழ்நாடு சமூக நீதித் துறை, குடிமக்கள் சாசனம் 2026–2027, PDF பக்கம் 25 (அச்சுப் பக்கம் 20), தாட்கோ பகுதி.", sourceLink: "பதிவேற்றப்பட்ட சாசனத்தின் 25-ஆம் பக்கத்தைத் திற",
    benefit: "திட்டச் செலவில் 35% மானியம், அதிகபட்சம் ₹3,50,000, மற்றும் முறையாகத் திருப்பிச் செலுத்துவதற்கு 6% வட்டி மானியம் என சாசனம் குறிப்பிடுகிறது. இந்த எடுத்துக்காட்டில் ₹5,00,000-இன் 35% ₹1,75,000; திட்ட நிபந்தனைகள் மற்றும் ஒப்புதலுக்கு உட்பட்டது.",
    excerpt: "பதிவேற்றப்பட்ட சாசனத்தில் உள்ள ஆங்கில வாசகம்", explanation: "கண்டறியும் கருவி சரிபார்த்தவை", state: "மாநிலம்", age: "வயது", annual_family_income: "ஆண்டு குடும்ப வருமானம்", additional_eligibility: "பிற தகுதி நிபந்தனைகள்",
    matched: "பொருந்துகிறது", unknown: "ஆய்வு தேவை", not_matched: "பொருந்தவில்லை", expected: "திட்ட விதி",
    potential_match: "பொருந்தக்கூடிய திட்டம்", more_information_needed: "மேலும் தகவல் தேவை", notMatch: "தற்போது பொருந்தவில்லை",
    review: "முந்தைய தொழில் அனுபவம் மற்றும் தாட்கோ மானியம் முன்பு பெறாதிருத்தல் ஆகியவற்றையும் சாசனம் குறிப்பிடுகிறது. இவற்றை இந்தக் கருவி இன்னும் சரிபார்க்க முடியாது; சமூகப் பிரிவு மற்றும் பிற நிபந்தனைகளையும் சம்பந்தப்பட்ட அலுவலரிடம் உறுதிப்படுத்த வேண்டும். இந்த எடுத்துக்காட்டில் வருமான வரம்பு ≤ ₹3,00,000 எனக் கணக்கிடப்படுகிறது. சாசனத்தில் ‘வருமான வரம்பு’ எனக் குறிப்பிடப்பட்டுள்ளது; தாட்கோ ஆதாரங்களில் எல்லை குறித்த வேறுபாடு இருப்பதால், சரியாக ₹3 லட்சம் வருமானத்திற்கான தகுதியை அதிகாரப்பூர்வமாக உறுதிப்படுத்த வேண்டும். மாதிரி வருமானமான ₹2 லட்சம் இந்த எல்லைக்குக் கீழே உள்ளது. இது தகுதி அல்லது நிதி வழங்குவதற்கான முடிவு அல்ல; திட்டத்தின் தற்போதைய நிலை சரிபார்க்கப்படவில்லை.",
  },
} as const;

export default function SchemeExample({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [result, setResult] = useState<ExampleResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  async function show() {
    setLoading(true); setError(false);
    try {
      const response = await fetch("/api/scheme-example", { cache: "no-store" });
      if (!response.ok) throw new Error();
      setResult(await response.json() as ExampleResult);
    } catch { setError(true); } finally { setLoading(false); }
  }
  return <section className="scheme-example" aria-labelledby="scheme-example-title">
    <p className="scheme-example-label">{t.label}</p><h2 id="scheme-example-title">{t.title}</h2><p>{t.intro}</p>
    {!result && <Button type="button" onClick={() => void show()} disabled={loading}>{loading ? t.loading : t.show}</Button>}
    {error && <p role="status">{t.error}</p>}
    {result && <div className="scheme-example-result" aria-live="polite">
      <div><h3>{t.profile}</h3><p>{t.profileText}</p></div>
      <div><p className="scheme-example-status">{result.status === "not_matched" ? t.notMatch : t[result.status]}</p>
        <h3>{t.scheme}</h3><p>{t.benefit}</p>
        <h4>{t.excerpt}</h4><blockquote>“35% subsidy or up to Rs.3.50 Lakhs toward project cost for starting self-employment ventures. 6% interest subsidy provided for prompt repayment.”</blockquote>
        <h4>{t.explanation}</h4><ul>{result.reasons.map((reason) => <li key={reason.field}>
          {reason.field in t ? t[reason.field as keyof typeof t] : t.additional_eligibility}: {t[reason.outcome]}
          {reason.expected && <> · {t.expected}: {reason.expected}</>}</li>)}</ul>
        <p className="scheme-example-review">{t.review}</p><p className="scheme-example-source">{t.source} <a href="/scheme-sources/tn-social-justice-charter-2026-27.pdf#page=25" target="_blank" rel="noopener noreferrer">{t.sourceLink}</a> · <a href="https://tahdco.com/" target="_blank" rel="noopener noreferrer">TAHDCO</a></p>
      </div>
    </div>}
  </section>;
}
