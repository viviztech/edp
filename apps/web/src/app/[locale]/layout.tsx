import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { authMessages } from "../../lib/auth-messages";
import { PublicNavigation } from "../../components/public-navigation";
import { isLocale, messages } from "../../lib/messages";
import "../styles.css";
import "./public-shell.css";
import "./workspace-shell.css";
import { publicNavLabels, starterPageList } from "../../lib/public-site-content";
import { siteUrl } from "../../lib/site-url";

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  icons: {
    icon: "/cse-logo.png",
    apple: "/cse-logo.png",
  },
};

export default async function LocaleLayout({ children, params }: {
  children: React.ReactNode; params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const text = messages[locale];
  const labels = publicNavLabels[locale];
  const pages = starterPageList(locale);
  const program = pages.filter((page) => page.group === "program");
  const support = pages.filter((page) => page.group === "support");
  return <html lang={locale}><body>
    <a className="skip" href="#main">{text.skip}</a>
    <header className="site-header"><div className="site-header-inner"><Link className="identity" href={`/${locale}`} aria-label={text.organization}><Image className="identity-logo" src="/cse-logo.png" width={88} height={88} alt="" preload /><span className="identity-copy"><strong>{text.organization}</strong><span>{text.title}</span></span></Link></div>
      <div className="site-navigation-bar"><div className="site-navigation-inner">
      <PublicNavigation
        locale={locale}
        navigationLabel={text.navigation}
        labels={{ ...labels, account: authMessages[locale].login, language: locale === "en" ? "தமிழ்" : "English" }}
        program={program.map((page) => ({ title: page.title, href: `/${locale}/pages/${page.slug}` }))}
        support={support.map((page) => ({ title: page.title, href: page.slug === "resources" ? `/${locale}/resources` : `/${locale}/pages/${page.slug}` }))}
      />
    </div></div></header>
    {children}
    <footer className="site-footer"><div className="site-footer-inner"><div className="site-footer-brand"><Image src="/cse-logo.png" width={68} height={68} alt="" /><div><strong>{text.organization}</strong><span>{text.title}</span></div></div><nav className="site-footer-links" aria-label={locale === "ta" ? "அடிக்குறிப்பு வழிகாட்டி" : "Footer navigation"}><Link href={`/${locale}`}>{labels.home}</Link><a href={`/${locale}/resources`}>{support.find((page) => page.slug === "resources")?.title}</a><Link href={`/${locale}/pages/contact`}>{labels.contact}</Link></nav></div></footer>
  </body></html>;
}
