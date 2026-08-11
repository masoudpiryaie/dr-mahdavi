import { notFound } from "next/navigation";
import { ContentSection, PageHero } from "@/components/page-primitives";
import { copyByLocale, isLocale } from "@/lib/site-content";
import { BlogList } from "@/components/blog/blog-list";
import { getPosts } from "@/lib/api/content";

export default async function BlogPage({params}:{params:Promise<{locale:string}>}) {
  const {locale}=await params; if(!isLocale(locale)) notFound(); const copy=copyByLocale[locale];
  const posts=await getPosts(locale);
  return <main><PageHero locale={locale} eyebrow={copy.pages.blogEyebrow} title={copy.nav.blog} text={copy.labels.journalText}/><ContentSection><BlogList locale={locale} posts={posts}/></ContentSection></main>;
}
