import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buttonVariants } from "../../../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../components/ui/card";
import type { components } from "../../../lib/api-contracts";

type Dashboard = components["schemas"]["ReportDashboard"];
type Locale = "en" | "ta";
const keys = ["leads", "applications", "enrollments", "valid_certificates"];

export function reportWindow(now = new Date()) {
  const through = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  const from = new Date(through.getTime() - 29 * 86400000);
  return { from_date: from.toISOString().slice(0, 10), through_date: through.toISOString().slice(0, 10) };
}

export function OverviewMetrics({ dashboard, locale, organization }: { dashboard: Dashboard | null; locale: Locale; organization: string }) {
  const t = locale === "ta" ? { title: "செயல்பாட்டுக் கண்ணோட்டம்", dates: "கடந்த 30 நாட்கள் · UTC தேதிகள் உட்பட", unavailable: "தற்போது அறிக்கை விவரங்கள் கிடைக்கவில்லை.", missing: "கிடைக்கவில்லை", link: "அனைத்து அறிக்கைகளும்" } : { title: "Operational overview", dates: "Last 30 days · inclusive UTC dates", unavailable: "Report data is currently unavailable.", missing: "Unavailable", link: "View all reports" };
  return <section className="dashboard-section" aria-labelledby="dashboard-metrics">
    <div className="dashboard-metrics-heading"><div className="dashboard-section-heading"><h2 id="dashboard-metrics">{t.title}</h2><p>{t.dates}{dashboard && ` · ${dashboard.filters.from_date} — ${dashboard.filters.through_date}`}</p></div>
      <Link className={buttonVariants({ variant: "outline", size: "sm" })} href={`/${locale}/admin/reports?organization=${encodeURIComponent(organization)}`}>{t.link}<ArrowUpRight data-icon="inline-end" /></Link></div>
    {!dashboard ? <Card><CardContent><p role="status">{t.unavailable}</p></CardContent></Card> : <>
      <div className="dashboard-metrics">{keys.map(key => {
        const metric = dashboard.metrics.find(item => item.key === key);
        if (!metric) return null;
        return <Card key={key}><CardHeader><CardDescription>{locale === "ta" ? metric.label_ta : metric.label_en}</CardDescription><CardTitle>{metric.value == null ? t.missing : metric.value.toLocaleString(locale, { maximumFractionDigits: 2 })}</CardTitle></CardHeader><CardContent><p>{locale === "ta" ? metric.definition_ta : metric.definition_en}</p>{(locale === "ta" ? metric.caveat_ta : metric.caveat_en) && <p>{locale === "ta" ? metric.caveat_ta : metric.caveat_en}</p>}</CardContent></Card>;
      })}</div>
      <p className="dashboard-metrics-caveat">{locale === "ta" ? dashboard.caveat_ta : dashboard.caveat_en}</p>
    </>}
  </section>;
}
