import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { publicEditorialItem, type EditorialKind } from "../../../../../lib/public-editorial";
import type { Metadata } from "next";
import { absoluteUrl } from "../../../../../lib/site-url";
import { isLocale } from "../../../../../lib/messages";
import { editorialLabels } from "../../../../../lib/editorial-copy";
import "../../../public-pages.css";

const kinds: EditorialKind[] = ["news", "event", "faq", "testimonial"];
export const dynamic = "force-dynamic";

type Props = { params: Promise<{ locale: string; kind: string; slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await params;
  if (!isLocale(p.locale) || !kinds.includes(p.kind as EditorialKind)) return {};
  const item = await publicEditorialItem(p.kind as EditorialKind, p.slug, p.locale);
  return { title: item?.title ?? p.kind, description: item?.body?.slice(0, 160), alternates: {
    canonical: absoluteUrl(`/${p.locale}/content/${p.kind}/${p.slug}`),
    languages: { en: absoluteUrl(`/en/content/${p.kind}/${p.slug}`), ta: absoluteUrl(`/ta/content/${p.kind}/${p.slug}`) },
  } };
}
export default async function EditorialDetail({ params }: Props) {
  const p = await params;
  if (!isLocale(p.locale) || !kinds.includes(p.kind as EditorialKind)) notFound();
  const item = await publicEditorialItem(p.kind as EditorialKind, p.slug, p.locale);
  if (!item) notFound();
  return <main id="main" tabIndex={-1} className="editorial-public">
    <article className="editorial-public-shell">
      <p className="public-eyebrow">{editorialLabels[p.locale][item.kind]}</p>
      <h1>{item.title}</h1>
      {item.starts_at && <p className="editorial-detail-date">{new Intl.DateTimeFormat(p.locale).format(new Date(item.starts_at))}</p>}
      <p className="editorial-detail-body">{item.body}</p>
      <Link className="editorial-public-back" href={`/${p.locale}/content/${p.kind}`}><ArrowLeft size={18} aria-hidden="true" />{editorialLabels[p.locale][item.kind]}</Link>
    </article>
  </main>;
}
