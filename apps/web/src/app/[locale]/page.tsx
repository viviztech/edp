import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, BookOpen, ClipboardCheck, Landmark, Search } from "lucide-react";
import { isLocale, messages } from "../../lib/messages";
import { starterPageList } from "../../lib/public-site-content";
import "./home.css";

const content = {
  en: {
    label: "Social Justice Entrepreneurship Hub (SJEH)",
    title: "Start a business.", emphasis: "Build it to last.",
    intro: "Weekend training for 50 Scheduled Caste entrepreneurs aged 18–45 spans 15 days over three months. Build a five-year plan and get mentor support for three more months.",
    apply: "How to apply", find: "Find schemes",
    photo: "A tailor at her sewing machine in a garment workshop",
    heading: "How can we help you?", all: "All resources",
    cards: [
      ["Explore the program", "See what you’ll learn, how mentoring works and who can apply."],
      ["Find government schemes", "Compare support for your business and check the eligibility rules."],
      ["Track your application", "Sign in to continue a saved form or check the status of a submission."],
    ],
    journey: "From idea to enterprise", stepsLabel: "Your program journey",
    steps: [
      ["Check eligibility", "Read the intake notice for dates, entry requirements and the documents you’ll need.", "Eligibility"],
      ["Prepare your application", "Preview the 22 questions and gather your investment, annual revenue and cost figures.", "Application guide"],
      ["Learn with a mentor", "Once enrolled, follow your training schedule, complete assignments and discuss your goals.", "Training structure"],
      ["Plan your next move", "Work through costs, customers and funding needs. Ask your mentor to review your plan.", "Mentoring"],
    ],
    help: "Have a question about the program?", contact: "Contact the team",
    questions: "Frequently asked questions",
  },
  ta: {
    label: "சமூகநீதி தொழில்முனைவோர் மையம் (SJEH)",
    title: "தொழில் தொடங்குங்கள்.", emphasis: "நிலைத்து வளருங்கள்.",
    intro: "18–45 வயதுள்ள 50 பட்டியலினத் தொழில்முனைவோருக்கு மூன்று மாதங்களில் 15 நாட்கள் வார இறுதிப் பயிற்சி. ஐந்தாண்டு வளர்ச்சித் திட்டம் உருவாக்கி, மேலும் மூன்று மாதங்கள் வழிகாட்டுதல் பெறுங்கள்.",
    apply: "விண்ணப்பிப்பது எப்படி?", find: "திட்டங்களைத் தேடுங்கள்",
    photo: "தையல் பட்டறையில் இயந்திரத்துடன் பணிபுரியும் பெண் தொழில்முனைவோர்",
    heading: "உங்களுக்கு என்ன உதவி தேவை?", all: "அனைத்து வளங்களும்",
    cards: [
      ["திட்டத்தை அறியுங்கள்", "பயிற்சி, வழிகாட்டுதல் மற்றும் விண்ணப்பிக்கத் தேவையான தகுதிகளை அறியுங்கள்."],
      ["அரசுத் திட்டங்களைத் தேடுங்கள்", "உங்கள் தொழிலுக்கான உதவிகளையும் தகுதி விதிகளையும் ஒப்பிடுங்கள்."],
      ["விண்ணப்ப நிலை", "சேமித்த விண்ணப்பத்தைத் தொடர அல்லது சமர்ப்பித்த விண்ணப்பத்தின் நிலையைப் பார்க்க உள்நுழையுங்கள்."],
    ],
    journey: "யோசனையிலிருந்து தொழில் வரை", stepsLabel: "உங்கள் பயணம்",
    steps: [
      ["தகுதியைச் சரிபாருங்கள்", "தேதிகள், தகுதி விதிகள் மற்றும் தேவையான ஆவணங்களைச் சேர்க்கை அறிவிப்பில் பாருங்கள்.", "தகுதி"],
      ["விண்ணப்பத்தைத் தயாரியுங்கள்", "22 கேள்விகளையும் பார்த்து முதலீடு, ஆண்டு வருவாய், செலவு விவரங்களைத் தயாரியுங்கள்.", "விண்ணப்ப வழிகாட்டி"],
      ["வழிகாட்டியுடன் கற்றிடுங்கள்", "சேர்க்கைக்குப் பின் பயிற்சி அட்டவணையைப் பின்பற்றி, பயிற்சிப் பணிகளை முடித்து, இலக்குகளை விவாதியுங்கள்.", "பயிற்சி அமைப்பு"],
      ["அடுத்த படியைத் திட்டமிடுங்கள்", "செலவுகள், வாடிக்கையாளர்கள், நிதித் தேவைகளை மதிப்பிட்டு வழிகாட்டியின் கருத்தைக் கேளுங்கள்.", "வழிகாட்டுதல்"],
    ],
    help: "திட்டம் குறித்த கேள்விகள் உள்ளனவா?", contact: "தொடர்பு கொள்ளுங்கள்",
    questions: "அடிக்கடி கேட்கப்படும் கேள்விகள்",
  },
} as const;

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const title = messages[locale].title + " | " + messages[locale].organization;
  const description = content[locale].intro;
  return {
    title, description,
    alternates: { canonical: "/" + locale, languages: { en: "/en", ta: "/ta" } },
    openGraph: { title, description, locale: locale === "ta" ? "ta_IN" : "en_IN",
      images: [{ url: "/tailoring-workshop.webp", width: 1536, height: 1024, alt: content[locale].photo }] },
  };
}

export default async function Home({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const copy = content[locale];
  const base = "/" + locale;
  const finder = base + "/resources#scheme-finder-title";
  const routes = ["/pages/about", "/resources#scheme-finder-title", "/account"];
  const steps = ["eligibility", "apply", "training-structure", "mentors"];
  const topics = starterPageList(locale).filter(p => ["benefits", "schemes", "funding-opportunities"].includes(p.slug));

  return <main id="main" className="edp-home">
    <section className="edp-hero" aria-labelledby="home-title">
      <div className="edp-wrap">
        <div className="edp-copy">
          <p className="edp-label">{copy.label}</p>
          <h1 id="home-title">{copy.title} <em>{copy.emphasis}</em></h1>
          <p className="edp-intro">{copy.intro}</p>
          <div className="edp-actions">
            <Link href={base + "/pages/apply"}>{copy.apply}<ArrowRight aria-hidden size={19}/></Link>
            <a href={finder}><Search aria-hidden size={18}/>{copy.find}</a>
          </div>
        </div>
      </div>
      <div className="edp-photo">
        <Image src="/tailoring-workshop.webp" alt={copy.photo} fill preload sizes="(max-width: 760px) 100vw, 54vw" />
      </div>
    </section>
    <section className="edp-wrap edp-services" aria-labelledby="services-title">
      <div className="edp-section-head">
        <h2 id="services-title">{copy.heading}</h2>
        <a href={base + "/resources"}>{copy.all}<ArrowRight size={17} aria-hidden/></a>
      </div>
      <div className="edp-cards">
        {copy.cards.map(([name, detail], i) => {
          const Icon = [BookOpen, Landmark, ClipboardCheck][i];
          const body = <><span><Icon size={26} aria-hidden/></span><ArrowUpRight aria-hidden size={21}/><h3>{name}</h3><p>{detail}</p></>;
          return i === 1 ? <a key={name} href={finder}>{body}</a> :
            <Link key={name} href={base + routes[i]}>{body}</Link>;
        })}
      </div>
    </section>
    <section className="edp-path" aria-labelledby="journey-title">
      <div className="edp-wrap">
        <div><p className="edp-label">{copy.stepsLabel}</p><h2 id="journey-title">{copy.journey}</h2>
          <div className="edp-topics">{topics.map(p => <Link key={p.slug} href={base + "/pages/" + p.slug}>{p.title}<ArrowUpRight size={17} aria-hidden/></Link>)}</div>
        </div>
        <ol>{copy.steps.map(([name, detail, action], i) => <li key={name}>
          <span aria-hidden>0{i+1}</span><div><h3>{name}</h3><p>{detail}</p>
          <Link href={base + "/pages/" + steps[i]}>{action}<ArrowRight size={16} aria-hidden/></Link></div>
        </li>)}</ol>
      </div>
    </section>
    <section className="edp-wrap edp-help"><h2>{copy.help}</h2>
      <Link href={base + "/content/faq"}>{copy.questions}</Link>
      <Link href={base + "/pages/contact"}>{copy.contact}<ArrowRight size={17} aria-hidden/></Link>
    </section>
  </main>;
}
