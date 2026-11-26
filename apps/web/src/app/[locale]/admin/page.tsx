import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowUpRight, BookOpen, Building2, ClipboardList, FileText, LifeBuoy, UsersRound } from "lucide-react";
import { buttonVariants } from "../../../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../components/ui/card";
import { StaffModuleNav } from "../../../components/staff-module-nav";
import type { components } from "../../../lib/api-contracts";
import { authMessages } from "../../../lib/auth-messages";
import { isLocale } from "../../../lib/messages";
import { serverApi } from "../../../lib/server-api";
import Audit from "./view";
import { OverviewMetrics, reportWindow } from "./overview-metrics";
import "./dashboard.css";

const shortcuts = [
  { route: "knowledge", permissions: ["knowledge.manage", "funding.manage"], icon: BookOpen, en: ["Schemes and resources", "Manage schemes and funding resources."], ta: ["திட்டங்கள் மற்றும் வளங்கள்", "திட்டங்கள் மற்றும் நிதி வளங்களை நிர்வகிக்கவும்."] },
  { route: "programs", permissions: ["program.view"], icon: Building2, en: ["Programs", "Manage programs, centers and cohorts."], ta: ["பயிற்சித் திட்டங்கள்", "திட்டங்கள், மையங்கள் மற்றும் குழுக்களை நிர்வகிக்கவும்."] },
  { route: "selection", permissions: ["selection.cycle.view"], icon: ClipboardList, en: ["Applications", "Review selection and submitted applications."], ta: ["விண்ணப்பங்கள்", "தேர்வு மற்றும் சமர்ப்பிக்கப்பட்ட விண்ணப்பங்களைப் பார்க்கவும்."] },
  { route: "crm", permissions: ["crm.lead.view"], icon: UsersRound, en: ["Leads", "Review leads and plan follow-ups."], ta: ["வாய்ப்புகள்", "வாய்ப்புகளைப் பார்த்து தொடர்புப் பணிகளைத் திட்டமிடவும்."] },
  { route: "content", permissions: ["cms.editorial.view"], icon: FileText, en: ["Content studio", "Manage news, events and stories."], ta: ["உள்ளடக்கப் பகுதி", "செய்திகள், நிகழ்வுகள் மற்றும் அனுபவங்களை நிர்வகிக்கவும்."] },
  { route: "helpdesk", permissions: ["ticket.view"], icon: LifeBuoy, en: ["Helpdesk", "Respond to support requests."], ta: ["உதவி மையம்", "உதவிக் கோரிக்கைகளுக்குப் பதிலளிக்கவும்."] },
] as const;

export default async function AdminShell({ params, searchParams }: {
  params: Promise<{ locale: string }>; searchParams: Promise<{ organization?: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const text = authMessages[locale];
  let response: Response;
  try { response = await serverApi("/auth/me"); }
  catch { return <main id="main"><p role="alert">{text.unavailable}</p></main>; }
  if (response.status === 401) redirect("/" + locale + "/account");
  if (!response.ok) return <main id="main"><p role="alert">{text.error}</p></main>;
  const profile: components["schemas"]["Profile"] = await response.json();
  const selected = (await searchParams).organization;
  const grant = profile.grants.find(item => (!selected || item.organization_id === selected) && item.permissions.includes("system.access"));
  if (!grant) return <main id="main"><p>{text.denied}</p><Link href={"/" + locale + "/account"}>{text.back}</Link></main>;
  let access: Response;
  try { access = await serverApi("/system/organizations/" + grant.organization_id + "/access"); }
  catch { return <main id="main"><p role="alert">{text.unavailable}</p></main>; }
  if (!access.ok) return <main id="main"><p>{text.denied}</p></main>;
  const organizations = profile.grants.filter(item => item.permissions.includes("system.access"));
  const availableShortcuts = shortcuts.filter(item => item.permissions.some(permission => grant.permissions.includes(permission)));
  let dashboard: components["schemas"]["ReportDashboard"] | null = null;
  if (grant.permissions.includes("report.view")) {
    const query = new URLSearchParams(reportWindow());
    try {
      const report = await serverApi(`/reports/organizations/${grant.organization_id}/dashboard?${query}`);
      if (report.ok) dashboard = await report.json();
    } catch { /* A report outage must not prevent access to the staff workspace. */ }
  }
  const copy = locale === "ta" ? {
    overview: "கண்ணோட்டம்", welcome: "வணக்கம்", intro: "உங்கள் நிறுவனத்தின் பணிகளை இங்கிருந்து நிர்வகிக்கவும்.", account: "என் கணக்கு", org: "தற்போதைய நிறுவனம்", signedIn: "உள்நுழைந்துள்ளவர்", access: "நிறுவன அணுகல்", accessDescription: "நீங்கள் அணுகக்கூடிய நிறுவனங்கள்", shortcuts: "விரைவு அணுகல்", shortcutDescription: "உங்கள் பணிப் பகுதிகளைத் திறக்கவும்.", switchOrg: "நிறுவனத்தை மாற்று", activity: "சமீபத்திய செயல்பாடுகள்", activityDescription: "இந்த நிறுவனத்தில் பதிவுசெய்யப்பட்ட செயல்கள்.", noShortcuts: "உங்கள் அனுமதிகளுக்கு ஏற்ற பணிப் பகுதிகள் இல்லை.",
  } : {
    overview: "Overview", welcome: "Welcome back", intro: "Manage your organization's work from one place.", account: "My account", org: "Current organization", signedIn: "Signed in as", access: "Organization access", accessDescription: "Organizations you can administer", shortcuts: "Quick access", shortcutDescription: "Open a workspace to get started.", switchOrg: "Switch organization", activity: "Recent activity", activityDescription: "Actions recorded for this organization.", noShortcuts: "No workspaces are available with your current permissions.",
  };
  return <main id="main" className="admin-home admin-dashboard">
    <StaffModuleNav locale={locale} organization={grant.organization_id} organizationName={grant.organization_name} permissions={grant.permissions} active="dashboard" />
    <div className="admin-dashboard-content">
      <header className="dashboard-heading"><div><p className="dashboard-kicker">{copy.overview}</p><h1>{copy.welcome}, {profile.display_name}</h1><p>{copy.intro}</p></div>
        <Link className={buttonVariants({ variant: "outline" })} href={`/${locale}/account`}>{copy.account}<ArrowUpRight data-icon="inline-end" /></Link></header>
      {grant.permissions.includes("report.view") && <OverviewMetrics dashboard={dashboard} locale={locale} organization={grant.organization_id} />}
      <div className="dashboard-summary">
        <Card><CardHeader><CardDescription>{copy.org}</CardDescription><CardTitle>{grant.organization_name}</CardTitle></CardHeader></Card>
        <Card><CardHeader><CardDescription>{copy.signedIn}</CardDescription><CardTitle>{profile.display_name}</CardTitle></CardHeader><CardContent><p>{profile.email}</p></CardContent></Card>
        <Card><CardHeader><CardDescription>{copy.access}</CardDescription><CardTitle>{organizations.length}</CardTitle></CardHeader><CardContent><p>{copy.accessDescription}</p></CardContent></Card>
      </div>
      {organizations.length > 1 && <nav className="dashboard-organizations" aria-label={copy.switchOrg}><strong>{copy.switchOrg}</strong>{organizations.map(item => <Link key={item.organization_id} href={`/${locale}/admin?organization=${encodeURIComponent(item.organization_id)}`} className={buttonVariants({ variant: item.organization_id === grant.organization_id ? "secondary" : "outline", size: "sm" })} aria-current={item.organization_id === grant.organization_id ? "page" : undefined}>{item.organization_name}</Link>)}</nav>}
      <section className="dashboard-section" aria-labelledby="dashboard-shortcuts"><div className="dashboard-section-heading"><h2 id="dashboard-shortcuts">{copy.shortcuts}</h2><p>{copy.shortcutDescription}</p></div>
        {availableShortcuts.length ? <div className="dashboard-shortcuts">{availableShortcuts.map(({ route, icon: Icon, ...labels }) => <Link key={route} className="dashboard-shortcut" href={`/${locale}/admin/${route}?organization=${encodeURIComponent(grant.organization_id)}`}><Card><CardHeader><span className="dashboard-shortcut-icon"><Icon aria-hidden="true" /></span><CardTitle>{labels[locale][0]}</CardTitle><CardDescription>{labels[locale][1]}</CardDescription><ArrowUpRight className="dashboard-shortcut-arrow" aria-hidden="true" /></CardHeader></Card></Link>)}</div> : <p>{copy.noShortcuts}</p>}
      </section>
      {grant.permissions.includes("audit.view") && <section className="dashboard-section" aria-labelledby="dashboard-activity"><div className="dashboard-section-heading"><h2 id="dashboard-activity">{copy.activity}</h2><p>{copy.activityDescription}</p></div><Audit key={grant.organization_id} organization={grant.organization_id} text={text} locale={locale} /></section>}
    </div>
  </main>;
}
