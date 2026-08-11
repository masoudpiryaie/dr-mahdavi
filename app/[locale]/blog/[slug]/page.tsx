import Link from "next/link";
import { notFound } from "next/navigation";
import { ContentSection, MedicalDisclaimer, PageHero } from "@/components/page-primitives";
import { copyByLocale, isLocale } from "@/lib/site-content";
import { getPost } from "@/lib/api/content";

export default async function ArticlePage({params}:{params:Promise<{locale:string;slug:string}>}) {
  const {locale,slug}=await params; if(!isLocale(locale)) notFound(); const copy=copyByLocale[locale];
  const post=await getPost(locale,slug); if(!post) notFound();
  const schema={"@context":"https://schema.org","@type":"Article",headline:post.title,description:post.excerpt,mainEntityOfPage:`https://drmahdavi-ent.com/${locale}/blog/${post.slug}`,author:{"@type":"Organization",name:copy.seo.organizationName}};
  return <main><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/><PageHero locale={locale} eyebrow={post.category||copy.nav.blog} title={post.title} text={post.excerpt}/><ContentSection><article className="legal prose">
    {(post.reviewer||post.lastReviewed)&&<p>{post.reviewer&&<><strong>{copy.article.reviewedBy}</strong> {post.reviewer}</>}{post.reviewer&&post.lastReviewed?" · ":""}{post.lastReviewed&&<><strong>{copy.article.lastReviewed}</strong> {post.lastReviewed}</>}</p>}
    {post.contentHtml?<div dangerouslySetInnerHTML={{__html:post.contentHtml}}/>:<p>{post.excerpt}</p>}
    {post.referenceList&&<section><h2>{copy.article.references}</h2><p style={{whiteSpace:"pre-line"}}>{post.referenceList}</p></section>}
    <MedicalDisclaimer locale={locale}/><div style={{marginTop:20}}><Link className="btn btn-primary" href={`/${locale}/book-consultation`}>{copy.hero.book}</Link></div>
  </article></ContentSection></main>;
}
