import { z } from "zod";
import type { Locale, Service } from "@/lib/site-content";
import { localizedPath, WordPressRequestError, wordpressFetch } from "@/lib/wordpress/client";

const rawContentSchema = z.object({
  id: z.number(),
  slug: z.string(),
  title: z.string(),
  content: z.string().default(""),
  excerpt: z.string().default(""),
  featuredImage: z.string().nullable().optional().default(null),
  summary: z.string().default(""),
  resultTime: z.string().default(""),
  angle: z.string().default(""),
  consentStatus: z.string().default(""),
  reviewer: z.string().default(""),
  lastReviewed: z.string().default(""),
  referenceList: z.string().default(""),
  treatmentCategories: z.array(z.string()).default([]),
  faqCategories: z.array(z.string()).default([]),
  beforeImage: z.string().nullable().optional().default(null),
  afterImage: z.string().nullable().optional().default(null),
});

const listSchema = z.array(rawContentSchema);
const nullableContentSchema = rawContentSchema.nullable();

const settingsSchema = z.object({
  phone: z.string().default(""),
  whatsapp: z.string().default(""),
  email: z.string().default(""),
  address: z.string().default(""),
  hours: z.string().default(""),
});

export type ContentItem = z.infer<typeof rawContentSchema>;
export type PracticeSettings = z.infer<typeof settingsSchema>;

export type BlogPost = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  contentHtml: string;
  category: string;
  featuredImage: string | null;
  reviewer: string;
  lastReviewed: string;
  referenceList: string;
};

export type FaqItem = { id: number; q: string; a: string; category: string };
export type ReviewItem = { id: number; text: string; title: string };
export type GalleryCase = {
  id: string;
  title: string;
  treatment: string;
  summary: string;
  resultTime: string;
  consentStatus: string;
  beforeImage: string | null;
  afterImage: string | null;
};

export type ServiceDetail = Service & {
  id: number;
  contentHtml: string;
  featuredImage: string | null;
  categories: string[];
};

export function stripHtml(html: string) {
  return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function mapService(item: ContentItem): ServiceDetail {
  const overview = stripHtml(item.content) || item.summary || item.excerpt;
  return {
    id: item.id,
    slug: item.slug,
    title: item.title,
    short: item.excerpt || item.summary || overview,
    overview,
    contentHtml: item.content,
    featuredImage: item.featuredImage,
    categories: item.treatmentCategories,
  };
}

export async function getServices(locale: Locale): Promise<ServiceDetail[]> {
  const items = await wordpressFetch(localizedPath("/services?per_page=50", locale), listSchema);
  return items.map(mapService);
}

export async function getService(locale: Locale, slug: string): Promise<ServiceDetail | undefined> {
  try {
    const item = await wordpressFetch(localizedPath(`/services/${encodeURIComponent(slug)}`, locale), rawContentSchema);
    return mapService(item);
  } catch (error) {
    if (error instanceof WordPressRequestError && error.status === 404) return undefined;
    throw error;
  }
}

export async function getPosts(locale: Locale): Promise<BlogPost[]> {
  const items = await wordpressFetch(localizedPath("/posts?per_page=50", locale), listSchema);
  return items.map((item) => ({
    id: item.id,
    slug: item.slug,
    title: item.title,
    excerpt: item.excerpt || item.summary || stripHtml(item.content),
    contentHtml: item.content,
    category: item.treatmentCategories[0] || "",
    featuredImage: item.featuredImage,
    reviewer: item.reviewer,
    lastReviewed: item.lastReviewed,
    referenceList: item.referenceList,
  }));
}

export async function getPost(locale: Locale, slug: string): Promise<BlogPost | undefined> {
  let item: ContentItem;
  try {
    item = await wordpressFetch(localizedPath(`/posts/${encodeURIComponent(slug)}`, locale), rawContentSchema);
  } catch (error) {
    if (error instanceof WordPressRequestError && error.status === 404) return undefined;
    throw error;
  }
  return {
    id: item.id,
    slug: item.slug,
    title: item.title,
    excerpt: item.excerpt || item.summary || stripHtml(item.content),
    contentHtml: item.content,
    category: item.treatmentCategories[0] || "",
    featuredImage: item.featuredImage,
    reviewer: item.reviewer,
    lastReviewed: item.lastReviewed,
    referenceList: item.referenceList,
  };
}

export async function getFaqs(locale: Locale): Promise<FaqItem[]> {
  const items = await wordpressFetch(localizedPath("/faqs?per_page=50", locale), listSchema);
  return items.map((item) => ({ id: item.id, q: item.title, a: stripHtml(item.content) || item.excerpt, category: item.faqCategories[0] || "" }));
}

export async function getReviews(locale: Locale): Promise<ReviewItem[]> {
  const items = await wordpressFetch(localizedPath("/reviews?per_page=20", locale), listSchema);
  return items.map((item) => ({ id: item.id, title: item.title, text: stripHtml(item.content) || item.excerpt }));
}

export async function getCases(locale: Locale): Promise<GalleryCase[]> {
  const items = await wordpressFetch(localizedPath("/cases?per_page=50", locale), listSchema);
  return items
    .filter((item) => ["approved", "demo"].includes(item.consentStatus.toLowerCase()))
    .map((item) => ({
      id: String(item.id), title: item.title, treatment: item.treatmentCategories[0] || "other",
      summary: item.summary || item.excerpt, resultTime: item.resultTime, consentStatus: item.consentStatus,
      beforeImage: item.beforeImage, afterImage: item.afterImage || item.featuredImage,
    }));
}

export async function getDoctor(locale: Locale): Promise<ContentItem | null> {
  try {
    return await wordpressFetch(localizedPath("/doctor", locale), nullableContentSchema);
  } catch (error) {
    if (error instanceof WordPressRequestError && error.status === 404) return null;
    throw error;
  }
}

export async function getSettings(): Promise<PracticeSettings> {
  return wordpressFetch("/settings", settingsSchema);
}

export async function getContentPage(locale: Locale, key: string): Promise<ContentItem | null> {
  try {
    return await wordpressFetch(localizedPath(`/pages/${encodeURIComponent(key)}`, locale), nullableContentSchema);
  } catch (error) {
    if (error instanceof WordPressRequestError && error.status !== 404) throw error;
    // Page records are optional presentation content. Domain collections never fall back in WordPress mode.
    return null;
  }
}
