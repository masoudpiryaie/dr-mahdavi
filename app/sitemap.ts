import type { MetadataRoute } from "next";
import { locales } from "@/lib/site-content";
import { getPosts, getServices } from "@/lib/api/content";

export default async function sitemap():Promise<MetadataRoute.Sitemap> {
  const base=process.env.NEXT_PUBLIC_SITE_URL||"https://drmahdavi-ent.com"; const staticPaths=["","/doctor","/services","/before-after","/blog","/faq","/contact","/book-consultation","/privacy","/cookie-policy","/medical-disclaimer","/legal"];
  const content=await Promise.all(locales.map(async locale=>({locale,services:await getServices(locale),posts:await getPosts(locale)})));
  return content.flatMap(({locale,services,posts})=>[...staticPaths.map(path=>({url:`${base}/${locale}${path}`,changeFrequency:"weekly" as const,priority:path===""?1:.7})),...services.map(s=>({url:`${base}/${locale}/services/${s.slug}`,changeFrequency:"monthly" as const,priority:.7})),...posts.map(p=>({url:`${base}/${locale}/blog/${p.slug}`,changeFrequency:"monthly" as const,priority:.6}))]);
}
