import type { Locale } from "@/lib/site-content";
export const queryKeys={services:(locale:Locale)=>["services",locale] as const,cases:(locale:Locale)=>["cases",locale] as const,faqs:(locale:Locale)=>["faqs",locale] as const,posts:(locale:Locale,search="")=>["posts",locale,search] as const};
