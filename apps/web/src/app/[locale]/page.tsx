import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, BookOpen, ClipboardList, Compass, Lightbulb, Search, Sprout } from "lucide-react";
import { LandingBanners } from "../../components/LandingBanners";
import { isLocale, messages } from "../../lib/messages";
import { starterPageList } from "../../lib/public-site-content";

const homeCopy = {
  en: {
    label: "Entrepreneurship Development Program",
    headline: "Support for every step of your business journey.",
    intro: "Explore entrepreneurship training, government schemes and resources to help you take your next step.",
    journeyLink: "Find schemes", applicationLink: "Explore applications",
    heroCaption: "Entrepreneurship, opportunity and inclusion",
    servicesEyebrow: "Services and information", servicesTitle: "How can we help you?",
    servicesIntro: "Find the right information and take the next step in your entrepreneurship journey.",
    services: [
      { title: "Find government schemes", body: "Explore central and state schemes for your business.", action: "Explore schemes" },
      { title: "Explore the program", body: "Learn about training, eligibility and program benefits.", action: "View program information" },
      { title: "Applications and account", body: "Sign in to access your account and explore applications.", action: "Go to your account" },
    ],
    statusLabel: "Program update",
    journeyEyebrow: "The journey", journeyTitle: "Every venture starts somewhere.",
    journeyIntro: "The program is designed to bring the steps of entrepreneurship into one connected experience.",
    steps: [
      { title: "Discover", body: "Learn about the program, understand eligibility, and see where your interests might lead." },
      { title: "Apply", body: "Create an account, share your idea, and follow your application as it progresses." },
      { title: "Learn & connect", body: "Build practical skills through training, resources, and guidance from mentors." },
      { title: "Plan & grow", body: "Develop a business plan and explore relevant opportunities for the next stage." },
    ],
    supportEyebrow: "More than a course", supportTitle: "Support for the whole path, not just the first step.",
    supportBody: "The EDP platform brings program information, learning, mentoring, business planning, and post-training support together in one place. Availability of each service depends on the program stage.",
    supportItems: [
      { title: "Practical learning", body: "Training and resources connected to the work of starting a business." },
      { title: "Guidance along the way", body: "Mentoring and program support as ideas become plans." },
      { title: "A view of what’s next", body: "Space to explore schemes, funding, and opportunities as they are published." },
    ],
    discoverEyebrow: "Explore", discoverTitle: "Find the information you need.",
    discoverBody: "Explore the essentials, then browse all pages for more detail and current updates.",
    allPages: "View all public pages",
    emptyPages: "Program pages are being prepared. Check back for eligibility, benefits, training details, and resources.",
    closeEyebrow: "Your next step", closeTitle: "Ready to explore your possibility?",
    closeBody: "Start with the program information, then visit your account to explore applications when you are ready.",
  },
  ta: {
    label: "தொழில்முனைவோர் மேம்பாட்டுத் திட்டம்",
    headline: "உங்கள் தொழில் பயணத்தின் ஒவ்வொரு படிக்கும் துணை.",
    intro: "உங்கள் அடுத்த படிக்கு உதவும் தொழில்முனைவோர் பயிற்சி, அரசுத் திட்டங்கள் மற்றும் வளங்களை ஆராயுங்கள்.",
    journeyLink: "திட்டங்களைக் கண்டறியுங்கள்", applicationLink: "விண்ணப்பங்களைப் பார்க்க",
    heroCaption: "தொழில்முனைவு, வாய்ப்பு மற்றும் உள்ளடக்கம்",
    servicesEyebrow: "சேவைகளும் தகவல்களும்", servicesTitle: "உங்களுக்கு எவ்வாறு உதவலாம்?",
    servicesIntro: "உங்களுக்குத் தேவையான தகவலைக் கண்டறிந்து தொழில்முனைவின் அடுத்த படியை எடுங்கள்.",
    services: [
      { title: "அரசுத் திட்டங்களைக் கண்டறிக", body: "உங்கள் தொழிலுக்கான மத்திய மற்றும் மாநிலத் திட்டங்களை ஆராயுங்கள்.", action: "திட்டங்களைப் பார்க்க" },
      { title: "திட்டத்தைப் பற்றி அறிக", body: "பயிற்சி, தகுதி மற்றும் திட்டப் பயன்களைப் பற்றி அறியுங்கள்.", action: "திட்டத் தகவல்களைப் பார்க்க" },
      { title: "விண்ணப்பங்களும் கணக்கும்", body: "உங்கள் கணக்கை அணுகவும் விண்ணப்பங்களைப் பார்க்கவும் உள்நுழையுங்கள்.", action: "உங்கள் கணக்கிற்குச் செல்லுங்கள்" },
    ],
    statusLabel: "திட்ட அறிவிப்பு",
    journeyEyebrow: "உங்கள் பயணம்", journeyTitle: "ஒவ்வொரு தொழிலும் ஓர் இடத்தில் தொடங்குகிறது.",
    journeyIntro: "தொழில்முனைவின் படிகளை ஒரே தொடர்ச்சியான அனுபவமாக இணைக்கும் வகையில் இந்தத் திட்டம் வடிவமைக்கப்பட்டுள்ளது.",
    steps: [
      { title: "அறிந்துகொள்ளுங்கள்", body: "திட்டம், தகுதி, உங்கள் ஆர்வத்திற்கு ஏற்ற வாய்ப்புகள் ஆகியவற்றைப் பற்றி அறிக." },
      { title: "விண்ணப்பியுங்கள்", body: "கணக்கை உருவாக்கி, உங்கள் யோசனையைப் பகிர்ந்து, விண்ணப்பத்தின் முன்னேற்றத்தைப் பாருங்கள்." },
      { title: "கற்றுக் கொள்ளுங்கள்", body: "பயிற்சி, வளங்கள், வழிகாட்டிகளின் உதவியுடன் நடைமுறைத் திறன்களை வளர்த்துக் கொள்ளுங்கள்." },
      { title: "திட்டமிட்டு வளருங்கள்", body: "தொழில் திட்டத்தை உருவாக்கி, அடுத்த கட்டத்திற்கான வாய்ப்புகளை ஆராயுங்கள்." },
    ],
    supportEyebrow: "பயிற்சியைத் தாண்டி", supportTitle: "தொடக்கம் முதல் வளர்ச்சி வரை துணை.",
    supportBody: "திட்டத் தகவல்கள், கற்றல், வழிகாட்டுதல், தொழில் திட்டமிடல், பயிற்சிக்குப் பிந்தைய ஆதரவு ஆகியவற்றை EDP தளம் ஒரே இடத்தில் இணைக்கிறது. ஒவ்வொரு சேவையும் திட்டத்தின் கட்டத்தைப் பொறுத்து கிடைக்கும்.",
    supportItems: [
      { title: "நடைமுறை கற்றல்", body: "தொழில் தொடங்குவதற்கான பயிற்சியும் அதனுடன் தொடர்புடைய வளங்களும்." },
      { title: "பயணத்தில் வழிகாட்டுதல்", body: "யோசனைகளைத் திட்டங்களாக்க உதவும் வழிகாட்டுதலும் திட்ட ஆதரவும்." },
      { title: "அடுத்த வாய்ப்புகள்", body: "வெளியிடப்படும் திட்டங்கள், நிதி வாய்ப்புகள், பிற வாய்ப்புகளை ஆராயும் இடம்." },
    ],
    discoverEyebrow: "ஆராயுங்கள்", discoverTitle: "உங்களுக்குத் தேவையான தகவலைக் கண்டறியுங்கள்.",
    discoverBody: "அடிப்படைத் தகவல்களை ஆராய்ந்து, மேலும் விவரங்களுக்கும் தற்போதைய செய்திகளுக்கும் அனைத்து பக்கங்களையும் பாருங்கள்.",
    allPages: "அனைத்து பொதுப் பக்கங்களும்",
    emptyPages: "திட்டப் பக்கங்கள் தயாராகின்றன. தகுதி, நன்மைகள், பயிற்சி விவரங்கள் மற்றும் வளங்களுக்காக மீண்டும் பாருங்கள்.",
    closeEyebrow: "அடுத்த படி", closeTitle: "உங்கள் வாய்ப்பை ஆராயத் தயாரா?",
    closeBody: "திட்டத் தகவல்களுடன் தொடங்குங்கள். தயாரானதும் உங்கள் கணக்கில் விண்ணப்பங்களைப் பாருங்கள்.",
  },
} as const;

const stepIcons = [Compass, Lightbulb, BookOpen, Sprout];

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return {
    title: messages[locale].title,
    description: messages[locale].description,
    openGraph: {
      title: messages[locale].title,
      description: messages[locale].description,
      images: [{ url: "/cse-logo.png", width: 900, height: 900, alt: "Social Justice Entrepreneurs Hub logo" }],
    },
  };
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const copy = homeCopy[locale];
  const text = messages[locale];
  const navigation = starterPageList(locale).filter((page) =>
    ["about", "eligibility", "benefits", "training-structure", "resources", "apply"].includes(page.slug));

  return <main id="main" className="landing-main">
    <section className="landing-hero" aria-labelledby="home-title">
      <div className="landing-hero-copy">
        <p className="landing-kicker"><span aria-hidden="true" />{copy.label}</p>
        <h1 id="home-title">{copy.headline}</h1>
        <p className="landing-lead">{copy.intro}</p>
        <div className="landing-actions">
          <a className="landing-button landing-button-primary" href={`/${locale}/resources#scheme-finder-title`}>{copy.journeyLink}<ArrowRight size={18} aria-hidden="true" /></a>
          <Link className="landing-button landing-button-text" href={"/" + locale + "/account"}>{copy.applicationLink}<ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
      </div>
      <div className="landing-hero-visual"><LandingBanners locale={locale} /><p>{copy.heroCaption}</p></div>
    </section>

    <div className="landing-status" role="status"><span className="landing-status-mark" aria-hidden="true" /><strong>{copy.statusLabel}</strong><span>{text.availability}</span></div>

    <section className="landing-section landing-services" aria-labelledby="services-title">
      <div className="landing-section-heading"><p className="landing-kicker">{copy.servicesEyebrow}</p><h2 id="services-title">{copy.servicesTitle}</h2><p>{copy.servicesIntro}</p></div>
      <div className="landing-service-grid">{copy.services.map((service, index) => {
        const Icon = [Search, BookOpen, ClipboardList][index];
        const href = index === 0 ? `/${locale}/resources#scheme-finder-title` : index === 1 ? `/${locale}/pages/about` : `/${locale}/account`;
        const content = <><span className="landing-service-icon"><Icon size={23} aria-hidden="true" /></span><h3>{service.title}</h3><p>{service.body}</p><span className="landing-service-action">{service.action}<ArrowRight size={17} aria-hidden="true" /></span></>;
        return index === 0 ? <a className="landing-service-card" key={service.title} href={href}>{content}</a> : <Link className="landing-service-card" key={service.title} href={href}>{content}</Link>;
      })}</div>
    </section>

    <section id="journey" className="landing-section landing-journey" aria-labelledby="journey-title">
      <div className="landing-section-heading"><p className="landing-kicker">{copy.journeyEyebrow}</p><h2 id="journey-title">{copy.journeyTitle}</h2><p>{copy.journeyIntro}</p></div>
      <ol className="landing-steps">{copy.steps.map((step, index) => { const Icon = stepIcons[index]; return <li key={step.title}><div className="landing-step-top"><span>{String(index + 1).padStart(2, "0")}</span><Icon size={22} strokeWidth={1.6} aria-hidden="true" /></div><h3>{step.title}</h3><p>{step.body}</p></li>; })}</ol>
    </section>

    <section className="landing-support" aria-labelledby="support-title">
      <div className="landing-support-intro"><p className="landing-kicker">{copy.supportEyebrow}</p><h2 id="support-title">{copy.supportTitle}</h2><p>{copy.supportBody}</p></div>
      <div className="landing-support-list">{copy.supportItems.map((item, index) => <div className="landing-support-item" key={item.title}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{item.title}</h3><p>{item.body}</p></div></div>)}</div>
    </section>

    <section className="landing-section landing-discover" aria-labelledby="discover-title">
      <div className="landing-section-heading"><p className="landing-kicker">{copy.discoverEyebrow}</p><h2 id="discover-title">{copy.discoverTitle}</h2><p>{copy.discoverBody}</p></div>
      <div className="landing-page-grid">{navigation.map((page, index) => <Link className="landing-page-link" key={page.slug} href={"/" + locale + "/pages/" + page.slug}><span className="landing-page-index">{String(index + 1).padStart(2, "0")}</span><strong>{page.title}</strong><ArrowUpRight size={21} aria-hidden="true" /></Link>)}</div>
      <Link className="landing-all-pages" href={"/" + locale + "/pages"}>{copy.allPages}<ArrowRight size={18} aria-hidden="true" /></Link>
    </section>

    <section className="landing-close" aria-labelledby="close-title"><div><p className="landing-kicker">{copy.closeEyebrow}</p><h2 id="close-title">{copy.closeTitle}</h2><p>{copy.closeBody}</p></div><Link className="landing-button landing-button-primary" href={"/" + locale + "/account"}>{copy.applicationLink}<ArrowRight size={18} aria-hidden="true" /></Link></section>
  </main>;
}
