import type { MetadataRoute } from "next";
import { absoluteUrl } from "../lib/site-url";
import { starterPages } from "../lib/public-site-content";
const locales=["en","ta"];
const kinds=["news","event","faq","testimonial"];
export const dynamic = "force-dynamic";
export default function sitemap(): MetadataRoute.Sitemap {
  const urls: MetadataRoute.Sitemap=[];
  for (const locale of locales) {
    urls.push({url:absoluteUrl(`/${locale}`),alternates:{languages:{en:absoluteUrl(`/en`),ta:absoluteUrl(`/ta`)}}});
    urls.push({url:absoluteUrl(`/${locale}/pages`),alternates:{languages:{en:absoluteUrl(`/en/pages`),ta:absoluteUrl(`/ta/pages`)}}});
    urls.push({url:absoluteUrl(`/${locale}/resources`),alternates:{languages:{en:absoluteUrl(`/en/resources`),ta:absoluteUrl(`/ta/resources`)}}});
    for (const page of starterPages) urls.push({url:absoluteUrl(`/${locale}/pages/${page.slug}`),alternates:{languages:{en:absoluteUrl(`/en/pages/${page.slug}`),ta:absoluteUrl(`/ta/pages/${page.slug}`)}}});
    for (const kind of kinds) urls.push({url:absoluteUrl(`/${locale}/content/${kind}`),alternates:{languages:{en:absoluteUrl(`/en/content/${kind}`),ta:absoluteUrl(`/ta/content/${kind}`)}}});
  }
  return urls;
}
